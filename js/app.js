const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxy1PiCLU9LfJGm6cmX8DETxlwKvyox3hSG4bwO_DCc8urRFn-LVre3k8tsFlzINkpB/exec";

const SESSION_PIN = "2026";
const EXAM_DURATION_SECONDS = 10 * 60;
const PENDING_RESULT_KEY = "antiPhishingPendingResult";
const ACTIVITY_DATE = "2026-12-17";
const LETTERS = ["A", "B", "C", "D"];

const state = {
  mode: null,
  participant: null,
  questions: [],
  answers: {},
  currentQuestion: 0,
  secondsRemaining: EXAM_DURATION_SECONDS,
  timerId: null,
  submitting: false,
  resultPayload: null,
  confirmAction: null
};

const elements = {
  pages: {
    home: document.getElementById("home-page"),
    identity: document.getElementById("identity-page"),
    exam: document.getElementById("exam-page"),
    result: document.getElementById("result-page")
  },
  identityForm: document.getElementById("identity-form"),
  identityError: document.getElementById("identity-error"),
  name: document.getElementById("participant-name"),
  participantClass: document.getElementById("participant-class"),
  code: document.getElementById("participant-code"),
  date: document.getElementById("activity-date"),
  pinDialog: document.getElementById("pin-dialog"),
  pinInput: document.getElementById("session-pin"),
  pinError: document.getElementById("pin-error"),
  confirmDialog: document.getElementById("confirm-dialog"),
  confirmMessage: document.getElementById("confirm-message"),
  confirmSubmit: document.getElementById("confirm-submit"),
  questionNavigation: document.getElementById("question-navigation"),
  questionNumber: document.getElementById("question-number"),
  questionText: document.getElementById("question-text"),
  answerOptions: document.getElementById("answer-options"),
  progressLabel: document.getElementById("progress-label"),
  progressPercent: document.getElementById("progress-percent"),
  progressBar: document.getElementById("progress-bar"),
  timerDisplay: document.getElementById("timer-display"),
  timerCard: document.getElementById("timer-card"),
  previousQuestion: document.getElementById("previous-question"),
  nextQuestion: document.getElementById("next-question"),
  submitExam: document.getElementById("submit-exam"),
  deliveryStatus: document.getElementById("delivery-status"),
  retryArea: document.getElementById("retry-area"),
  retryNote: document.getElementById("retry-note"),
  retrySend: document.getElementById("retry-send"),
  certificateCanvas: document.getElementById("certificate-canvas")
};

function fisherYatesShuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function formatLocalDate(date) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

function showPage(name) {
  Object.entries(elements.pages).forEach(([pageName, page]) => {
    page.classList.toggle("hidden", pageName !== name);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showDialog(dialog) {
  dialog.classList.remove("hidden");
  document.body.classList.add("dialog-open");
}

function hideDialog(dialog) {
  dialog.classList.add("hidden");
  if (elements.pinDialog.classList.contains("hidden") && elements.confirmDialog.classList.contains("hidden")) {
    document.body.classList.remove("dialog-open");
  }
}

function setError(element, message) {
  element.textContent = message;
  element.classList.toggle("hidden", !message);
}

function beginMode(mode) {
  if (mode === "posttest") {
    elements.pinInput.value = "";
    setError(elements.pinError, "");
    showDialog(elements.pinDialog);
    window.setTimeout(() => elements.pinInput.focus(), 0);
    return;
  }
  configureIdentity("pretest");
}

function configureIdentity(mode) {
  state.mode = mode;
  document.getElementById("selected-mode-label").textContent = mode === "pretest" ? "SESI PRETEST" : "SESI POSTTEST";
  elements.date.value = formatLocalDate(new Date(`${ACTIVITY_DATE}T12:00:00`));
  elements.date.dataset.isoDate = ACTIVITY_DATE;
  elements.identityError.classList.add("hidden");
  showPage("identity");
  elements.name.focus({ preventScroll: true });
}

function startExam(participant) {
  state.participant = participant;
  state.answers = {};
  state.currentQuestion = 0;
  state.secondsRemaining = EXAM_DURATION_SECONDS;
  state.submitting = false;
  const baseQuestions = window.PHISHING_QUESTIONS.map((question) => ({
    ...question,
    options: question.options.map((option) => ({ ...option }))
  }));
  state.questions = state.mode === "posttest"
    ? fisherYatesShuffle(baseQuestions).map((question) => ({
      ...question,
      options: fisherYatesShuffle(question.options)
    }))
    : baseQuestions;

  document.getElementById("exam-mode-label").textContent = state.mode === "pretest" ? "PRETEST" : "POSTTEST";
  elements.submitExam.disabled = false;
  elements.submitExam.innerHTML = 'Kumpulkan Jawaban <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  renderQuestionNavigation();
  renderQuestion();
  updateProgress();
  updateTimer();
  showPage("exam");
  window.clearInterval(state.timerId);
  state.timerId = window.setInterval(tickTimer, 1000);
}

function renderQuestionNavigation() {
  elements.questionNavigation.replaceChildren();
  state.questions.forEach((question, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "question-nav-button";
    button.textContent = String(index + 1);
    button.setAttribute("aria-label", `Soal ${index + 1}${state.answers[question.id] ? ", sudah dijawab" : ""}`);
    button.addEventListener("click", () => {
      state.currentQuestion = index;
      renderQuestion();
    });
    elements.questionNavigation.append(button);
  });
  updateNavigationState();
}

function updateNavigationState() {
  [...elements.questionNavigation.children].forEach((button, index) => {
    const question = state.questions[index];
    button.classList.toggle("is-current", index === state.currentQuestion);
    button.classList.toggle("is-answered", Boolean(state.answers[question.id]));
    button.setAttribute("aria-current", index === state.currentQuestion ? "step" : "false");
    button.setAttribute("aria-label", `Soal ${index + 1}${state.answers[question.id] ? ", sudah dijawab" : ""}`);
  });
}

function renderQuestion() {
  const question = state.questions[state.currentQuestion];
  elements.questionNumber.textContent = `SOAL ${state.currentQuestion + 1} DARI ${state.questions.length}`;
  elements.questionText.textContent = question.question;
  elements.answerOptions.replaceChildren();

  question.options.forEach((option, index) => {
    const label = document.createElement("label");
    label.className = `answer-option${state.answers[question.id] === option.id ? " is-selected" : ""}`;
    const input = document.createElement("input");
    input.type = "radio";
    input.name = `answer-${question.id}`;
    input.value = option.id;
    input.checked = state.answers[question.id] === option.id;
    input.setAttribute("aria-label", `${LETTERS[index]}. ${option.text}`);
    input.addEventListener("change", () => {
      state.answers[question.id] = option.id;
      renderQuestion();
      updateProgress();
    });
    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.textContent = LETTERS[index];
    const text = document.createElement("span");
    text.className = "answer-text";
    text.textContent = option.text;
    label.append(input, letter, text);
    elements.answerOptions.append(label);
  });

  elements.previousQuestion.disabled = state.currentQuestion === 0;
  elements.nextQuestion.disabled = state.currentQuestion === state.questions.length - 1;
  updateNavigationState();
}

function updateProgress() {
  const answeredCount = Object.keys(state.answers).length;
  const percentage = Math.round((answeredCount / state.questions.length) * 100);
  elements.progressLabel.textContent = `${answeredCount} dari ${state.questions.length} soal dijawab`;
  elements.progressPercent.textContent = `${percentage}%`;
  elements.progressBar.style.width = `${percentage}%`;
  updateNavigationState();
}

function updateTimer() {
  const minutes = Math.floor(state.secondsRemaining / 60);
  const seconds = state.secondsRemaining % 60;
  elements.timerDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  elements.timerCard.classList.toggle("timer-warning", state.secondsRemaining <= 60);
}

function tickTimer() {
  if (state.submitting) return;
  state.secondsRemaining = Math.max(0, state.secondsRemaining - 1);
  updateTimer();
  if (state.secondsRemaining === 0) {
    window.clearInterval(state.timerId);
    submitExam(true);
  }
}

function countCorrectAnswers() {
  return state.questions.reduce((total, question) => (
    total + (state.answers[question.id] === question.correctId ? 1 : 0)
  ), 0);
}

function createResultPayload() {
  const correctCount = countCorrectAnswers();
  return {
    kode_peserta: state.participant.code,
    nama_lengkap: state.participant.name,
    kelas: state.participant.className,
    jenis_tes: state.mode,
    skor: correctCount * 10,
    jawaban_benar: correctCount
  };
}

function showLoadingState() {
  elements.submitExam.disabled = true;
  elements.submitExam.innerHTML = '<span class="loading-spinner" aria-hidden="true"></span> Menyimpan hasil ke server...';
}

async function submitExam(isTimedOut = false) {
  if (state.submitting || !state.participant) return;
  state.submitting = true;
  window.clearInterval(state.timerId);
  showLoadingState();

  const payload = createResultPayload();
  state.resultPayload = payload;
  try {
    window.localStorage.setItem(PENDING_RESULT_KEY, JSON.stringify(payload));
  } catch (error) {
    console.warn("Hasil tidak dapat disimpan sementara di browser.", error);
  }

  showResult(payload, isTimedOut);
  await sendResult(payload);
}

async function sendResult(payload) {
  elements.retryArea.classList.add("hidden");
  elements.deliveryStatus.className = "delivery-status";
  elements.deliveryStatus.innerHTML = '<span class="loading-spinner loading-spinner-dark" aria-hidden="true"></span> Menyimpan hasil ke server...';

  if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL === "TEMPEL_URL_WEB_APP_GAS_DISINI") {
    showSendError("URL Google Apps Script belum dikonfigurasi. Hasil tersimpan sementara di browser ini.");
    return;
  }

  try {
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      body: JSON.stringify(payload)
    });
    elements.deliveryStatus.className = "delivery-status";
    elements.deliveryStatus.textContent = "Permintaan pengiriman sudah dikirim, tetapi browser tidak dapat memastikan apakah data tersimpan. Periksa Google Sheets sebelum mencoba ulang.";
    elements.retryArea.classList.remove("hidden");
    elements.retryNote.textContent = "Hasil tetap disimpan sementara di browser. Cek sheet terlebih dahulu sebelum mengirim ulang agar tidak membuat baris duplikat.";
  } catch (error) {
    console.error("Pengiriman hasil gagal.", error);
    showSendError("Permintaan gagal dikirim. Hasil tetap disimpan sementara di browser; periksa koneksi, lalu coba kirim ulang.");
  }
}

function showSendError(message) {
  elements.deliveryStatus.className = "delivery-status is-error";
  elements.deliveryStatus.textContent = message;
  elements.retryArea.classList.remove("hidden");
  elements.retryNote.textContent = "Browser tidak dapat membaca respons Apps Script. Periksa sheet sebelum mengirim ulang karena permintaan sebelumnya mungkin sudah tersimpan.";
}

function showResult(payload, isTimedOut) {
  const isPosttest = state.mode === "posttest";
  document.getElementById("result-eyebrow").textContent = isPosttest ? "POSTTEST SELESAI" : "PRETEST SELESAI";
  document.getElementById("result-title").textContent = isPosttest
    ? "Terima kasih, evaluasimu selesai!"
    : "Terima kasih telah berpartisipasi!";
  document.getElementById("result-message").textContent = isPosttest
    ? `${isTimedOut ? "Waktu pengerjaan telah habis. " : ""}Evaluasimu selesai, ${state.participant.name}. Sertifikat keikutsertaan dapat diunduh di bawah.`
    : `${isTimedOut ? "Waktu pengerjaan telah habis. " : ""}Terima kasih telah mengerjakan Pretest. Skor tidak ditampilkan agar evaluasi setelah materi tetap objektif.`;
  document.getElementById("posttest-score").classList.toggle("hidden", !isPosttest);
  document.getElementById("certificate-area").classList.toggle("hidden", !isPosttest);
  if (isPosttest) {
    document.getElementById("score-value").textContent = String(payload.skor);
    document.getElementById("correct-count").textContent = String(payload.jawaban_benar);
  }
  elements.deliveryStatus.textContent = "";
  elements.deliveryStatus.className = "delivery-status";
  elements.retryArea.classList.add("hidden");
  showPage("result");
}

function openSubmitConfirmation() {
  if (state.submitting) return;
  const unanswered = state.questions.length - Object.keys(state.answers).length;
  elements.confirmMessage.textContent = unanswered > 0
    ? `Masih ada ${unanswered} soal yang belum dijawab. Yakin ingin mengumpulkan sekarang? Jawaban tidak dapat diubah setelah dikumpulkan.`
    : "Semua soal sudah dijawab. Jawaban tidak dapat diubah setelah dikumpulkan.";
  showDialog(elements.confirmDialog);
}

function resetToHome() {
  window.clearInterval(state.timerId);
  state.mode = null;
  state.participant = null;
  state.questions = [];
  state.answers = {};
  state.currentQuestion = 0;
  state.secondsRemaining = EXAM_DURATION_SECONDS;
  state.submitting = false;
  state.resultPayload = null;
  elements.pinInput.value = "";
  elements.identityForm.reset();
  elements.retryArea.classList.add("hidden");
  setError(elements.identityError, "");
  hideDialog(elements.confirmDialog);
  hideDialog(elements.pinDialog);
  showPage("home");
}

function drawCertificate() {
  const canvas = elements.certificateCanvas;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas tidak tersedia pada browser ini.");
  const width = canvas.width;
  const height = canvas.height;

  context.fillStyle = "#f7f6f0";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#ffffff";
  context.fillRect(38, 38, width - 76, height - 76);

  context.fillStyle = "#0b5875";
  context.fillRect(38, 38, width - 76, 250);
  context.fillStyle = "#c6a93c";
  context.fillRect(38, 38, 12, 250);

  context.strokeStyle = "#d4bd68";
  context.lineWidth = 2;
  context.strokeRect(70, 70, width - 140, height - 140);
  context.strokeStyle = "#e7e0c3";
  context.lineWidth = 1;
  context.strokeRect(82, 82, width - 164, height - 164);

  context.textAlign = "center";
  context.fillStyle = "#eadb9d";
  context.font = "700 20px 'DM Sans', sans-serif";
  context.fillText("RUANG AMAN DIGITAL  •  SEMINAR EDUKASI", width / 2, 125);
  context.fillStyle = "#ffffff";
  context.font = "800 58px 'Manrope', sans-serif";
  context.fillText("SERTIFIKAT", width / 2, 205);
  context.fillStyle = "#d9e8ed";
  context.font = "500 18px 'DM Sans', sans-serif";
  context.fillText("PENGHARGAAN KEIKUTSERTAAN", width / 2, 244);

  context.fillStyle = "#708398";
  context.font = "500 22px 'DM Sans', sans-serif";
  context.fillText("Diberikan dengan bangga kepada", width / 2, 375);
  context.fillStyle = "#0b5875";
  context.font = "800 48px 'Manrope', sans-serif";
  const name = state.participant.name.trim();
  const nameFontSize = name.length > 32 ? 37 : name.length > 23 ? 42 : 48;
  context.font = `800 ${nameFontSize}px 'Manrope', sans-serif`;
  context.fillText(name, width / 2, 456, 1300);
  context.fillStyle = "#c6a93c";
  context.fillRect(width / 2 - 95, 480, 190, 3);

  context.fillStyle = "#64748b";
  context.font = "500 22px 'DM Sans', sans-serif";
  context.fillText(`Kelas ${state.participant.className}`, width / 2, 534);
  context.fillStyle = "#315265";
  context.font = "500 22px 'DM Sans', sans-serif";
  context.fillText("Telah mengikuti seminar edukasi pengenalan dan mitigasi phishing", width / 2, 625);
  context.fillText("bagi siswa kelas X jurusan perkantoran di", width / 2, 660);
  context.fillText("SMK BHAKTI INSANI KOTA BOGOR", width / 2, 695);

  context.fillStyle = "#687983";
  context.font = "500 19px 'DM Sans', sans-serif";
  const activityDate = new Date(`${state.participant.activityDate}T12:00:00`);
  context.fillText(`Diselenggarakan pada ${formatLocalDate(activityDate)}`, width / 2, 757);

  context.strokeStyle = "#c8b87c";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(width / 2 - 155, 886);
  context.lineTo(width / 2 + 155, 886);
  context.stroke();
  context.fillStyle = "#0b5875";
  context.font = "700 14px 'DM Sans', sans-serif";
  context.fillText("Mahasiswa Universitas Binaniaga Indonesia", width / 2, 921);
  context.fillStyle = "#76838a";
  context.font = "500 15px 'DM Sans', sans-serif";
  context.fillText("Seminar Edukasi Keamanan Siber", width / 2, 950);

  context.textAlign = "left";
  context.fillStyle = "#c6a93c";
  context.beginPath();
  context.arc(146, 965, 12, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#0b5875";
  context.font = "800 17px 'Manrope', sans-serif";
  context.fillText("Ruang Aman Digital", 168, 971);
  context.textAlign = "right";
  context.fillStyle = "#8190a0";
  context.font = "500 14px 'DM Sans', sans-serif";
  context.fillText(`Kode peserta: ${state.participant.code}`, width - 145, 971);
}

function downloadCertificate() {
  try {
    drawCertificate();
    const link = document.createElement("a");
    const safeName = state.participant.name.trim().replace(/[^\p{L}\p{N}-]+/gu, "-").replace(/^-|-$/g, "");
    link.download = `Sertifikat-Anti-Phishing-${safeName || "Peserta"}.png`;
    link.href = elements.certificateCanvas.toDataURL("image/png");
    link.click();
  } catch (error) {
    console.error("Sertifikat tidak dapat dibuat.", error);
    elements.deliveryStatus.className = "delivery-status is-error";
    elements.deliveryStatus.textContent = "Sertifikat tidak dapat dibuat. Coba gunakan browser terbaru dan ulangi.";
  }
}

document.querySelectorAll("[data-mode]").forEach((button) => {
  button.addEventListener("click", () => beginMode(button.dataset.mode));
});

document.getElementById("brand-home").addEventListener("click", (event) => {
  event.preventDefault();
  resetToHome();
});
document.getElementById("identity-back").addEventListener("click", resetToHome);
document.getElementById("result-home").addEventListener("click", resetToHome);
document.getElementById("footer-year").textContent = String(new Date().getFullYear());

elements.identityForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = elements.name.value.trim();
  const className = elements.participantClass.value.trim();
  const code = elements.code.value.trim();
  if (!name || !className || !code) {
    setError(elements.identityError, "Nama lengkap, kelas, dan kode peserta wajib diisi.");
    return;
  }
  setError(elements.identityError, "");
  startExam({ name, className, code, activityDate: elements.date.dataset.isoDate });
});

document.getElementById("pin-close").addEventListener("click", () => hideDialog(elements.pinDialog));
document.getElementById("pin-submit").addEventListener("click", () => {
  if (elements.pinInput.value.trim() !== SESSION_PIN) {
    setError(elements.pinError, "PIN tidak sesuai. Silakan periksa kembali PIN dari panitia.");
    elements.pinInput.focus();
    return;
  }
  hideDialog(elements.pinDialog);
  configureIdentity("posttest");
});
elements.pinInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") document.getElementById("pin-submit").click();
});
elements.pinDialog.addEventListener("click", (event) => {
  if (event.target === elements.pinDialog) hideDialog(elements.pinDialog);
});

elements.previousQuestion.addEventListener("click", () => {
  if (state.currentQuestion > 0) {
    state.currentQuestion -= 1;
    renderQuestion();
  }
});
elements.nextQuestion.addEventListener("click", () => {
  if (state.currentQuestion < state.questions.length - 1) {
    state.currentQuestion += 1;
    renderQuestion();
  }
});
elements.submitExam.addEventListener("click", openSubmitConfirmation);
document.getElementById("confirm-cancel").addEventListener("click", () => hideDialog(elements.confirmDialog));
elements.confirmSubmit.addEventListener("click", () => {
  hideDialog(elements.confirmDialog);
  submitExam(false);
});
elements.confirmDialog.addEventListener("click", (event) => {
  if (event.target === elements.confirmDialog) hideDialog(elements.confirmDialog);
});
elements.retrySend.addEventListener("click", async () => {
  if (!state.resultPayload) return;
  elements.retrySend.disabled = true;
  elements.retrySend.textContent = "Mengirim ulang...";
  await sendResult(state.resultPayload);
  elements.retrySend.disabled = false;
  elements.retrySend.textContent = "Coba Kirim Ulang Data";
});
document.getElementById("download-certificate").addEventListener("click", downloadCertificate);

elements.date.value = formatLocalDate(new Date(`${ACTIVITY_DATE}T12:00:00`));
elements.date.dataset.isoDate = ACTIVITY_DATE;
document.getElementById("footer-year").textContent = String(new Date().getFullYear());
