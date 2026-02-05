const lessons = [
  {
    title: "مقدمة في عالم التداول",
    description: "تعرف على الأساسيات ولماذا تداول الأسواق يحتاج خطة واضحة.",
    duration: "المدة: 12:45",
    file: "videos/lesson-01.mp4",
  },
  {
    title: "قراءة الشموع اليابانية",
    description: "فهم سلوك السعر من خلال أشكال الشموع ومعانيها.",
    duration: "المدة: 18:20",
    file: "videos/lesson-02.mp4",
  },
  {
    title: "الدعم والمقاومة",
    description: "رسم المستويات الرئيسية التي يعتمد عليها المتداولون.",
    duration: "المدة: 22:05",
    file: "videos/lesson-03.mp4",
  },
  {
    title: "إدارة رأس المال",
    description: "حدد حجم المخاطرة لتبقى في السوق بثقة وهدوء.",
    duration: "المدة: 16:10",
    file: "videos/lesson-04.mp4",
  },
  {
    title: "خطة التداول اليومية",
    description: "خطوات عملية لبناء روتين تداول احترافي.",
    duration: "المدة: 14:55",
    file: "videos/lesson-05.mp4",
  },
  {
    title: "سيكولوجية المتداول",
    description: "كيف تتعامل مع الخوف والطمع أثناء اتخاذ القرار.",
    duration: "المدة: 20:40",
    file: "videos/lesson-06.mp4",
  },
];

const playlist = document.getElementById("playlist");
const lessonTitle = document.getElementById("lessonTitle");
const lessonDescription = document.getElementById("lessonDescription");
const lessonDuration = document.getElementById("lessonDuration");
const lessonOrder = document.getElementById("lessonOrder");
const lessonVideo = document.getElementById("lessonVideo");
const totalLessons = document.getElementById("totalLessons");
const totalHours = document.getElementById("totalHours");

const updateStats = () => {
  totalLessons.textContent = lessons.length;
  const totalMinutes = lessons.reduce((sum, lesson) => {
    const match = lesson.duration.match(/(\d+):(\d+)/);
    if (!match) return sum;
    return sum + parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
  }, 0);
  const hours = (totalMinutes / 60).toFixed(1);
  totalHours.textContent = hours;
};

const renderPlaylist = () => {
  playlist.innerHTML = "";
  lessons.forEach((lesson, index) => {
    const card = document.createElement("div");
    card.className = "lesson-card";
    card.innerHTML = `
      <span>الدرس ${index + 1}</span>
      <h4>${lesson.title}</h4>
      <p>${lesson.description}</p>
      <span>${lesson.duration}</span>
    `;
    card.addEventListener("click", () => selectLesson(index));
    playlist.appendChild(card);
  });
};

const selectLesson = (index) => {
  const lesson = lessons[index];
  lessonTitle.textContent = lesson.title;
  lessonDescription.textContent = lesson.description;
  lessonDuration.textContent = lesson.duration;
  lessonOrder.textContent = `الدرس ${index + 1} من ${lessons.length}`;
  lessonVideo.querySelector("source").src = lesson.file;
  lessonVideo.load();

  document.querySelectorAll(".lesson-card").forEach((card, cardIndex) => {
    card.classList.toggle("active", cardIndex === index);
  });
};

renderPlaylist();
updateStats();
selectLesson(0);
