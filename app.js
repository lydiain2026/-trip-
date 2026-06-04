{\rtf1\ansi\ansicpg950\cocoartf2761
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 // ======================\
// PWA Register\
// ======================\
\
if ("serviceWorker" in navigator) \{\
  navigator.serviceWorker.register("service-worker.js");\
\}\
\
// ======================\
// Global\
// ======================\
\
let expenses =\
JSON.parse(\
localStorage.getItem("trip_expenses")\
) || [];\
\
// ======================\
// Bottom Navigation\
// ======================\
\
document\
.querySelectorAll(".nav-btn")\
.forEach(btn => \{\
\
  btn.addEventListener("click", () => \{\
\
    const page =\
    btn.dataset.page;\
\
    document\
    .querySelectorAll(".nav-btn")\
    .forEach(n =>\
      n.classList.remove("active")\
    );\
\
    btn.classList.add("active");\
\
    document\
    .querySelectorAll(".page")\
    .forEach(page =>\
      page.classList.remove("active")\
    );\
\
    document\
    .getElementById(\
      `page-$\{page\}`\
    )\
    .classList.add("active");\
\
  \});\
\
\});\
\
// ======================\
// Departure Countdown\
// ======================\
\
function updateCountdown() \{\
\
  const departure =\
  new Date("2026-06-05");\
\
  const today =\
  new Date();\
\
  const diff =\
  departure - today;\
\
  const days =\
  Math.ceil(\
    diff /\
    (1000 * 60 * 60 * 24)\
  );\
\
  document\
  .getElementById("countdown")\
  .innerHTML =\
  `\uc0\u36317 \u38626 \u20986 \u30332 \u36996 \u26377  $\{days\} \u22825 `;\
\
\}\
\
updateCountdown();\
\
// ======================\
// Day Tabs\
// ======================\
\
function renderDayTabs() \{\
\
  const tabs =\
  document.getElementById(\
    "day-tabs"\
  );\
\
  tabs.innerHTML = "";\
\
  tripData.days.forEach(\
  (day,index)=>\{\
\
    const btn =\
    document.createElement(\
      "button"\
    );\
\
    btn.className =\
    index === 0\
    ? "day-btn active"\
    : "day-btn";\
\
    btn.innerText =\
    day.date;\
\
    btn.onclick =\
    ()=>\{\
\
      document\
      .querySelectorAll(".day-btn")\
      .forEach(b =>\
        b.classList.remove("active")\
      );\
\
      btn.classList.add(\
        "active"\
      );\
\
      renderDay(index);\
\
    \};\
\
    tabs.appendChild(btn);\
\
  \});\
\
\}\
\
function renderDay(index)\{\
\
  const container =\
  document.getElementById(\
    "trip-container"\
  );\
\
  container.innerHTML = "";\
\
  const day =\
  tripData.days[index];\
\
  day.items.forEach(item=>\{\
\
    const card =\
    document.createElement("div");\
\
    card.className =\
    "trip-card";\
\
    card.innerHTML = `\
\
      <div class="trip-time">\
      $\{item.time\}\
      </div>\
\
      <div class="trip-title">\
      $\{item.title\}\
      </div>\
\
      <div class="trip-desc">\
      $\{item.desc\}\
      </div>\
\
      <button\
      class="map-btn"\
      onclick="openMap('$\{item.map\}')">\
\
      Google Map\uc0\u23566 \u33322 \
\
      </button>\
\
    `;\
\
    container.appendChild(card);\
\
  \});\
\
\}\
\
// ======================\
// Today Page\
// ======================\
\
function renderToday() \{\
\
  const todayBox =\
  document.getElementById(\
    "today-content"\
  );\
\
  const day =\
  tripData.days[0];\
\
  let html = "";\
\
  day.items\
  .slice(0,3)\
  .forEach(item=>\{\
\
    html += `\
    <div>\
      $\{item.time\}\
      \uc0\u65372 $\{item.title\}\
    </div>\
    `;\
\
  \});\
\
  todayBox.innerHTML =\
  html;\
\
  document\
  .getElementById(\
    "next-stop"\
  )\
  .innerText =\
  day.items[0].title;\
\
\}\
\
// ======================\
// Google Maps\
// ======================\
\
function openMap(place)\{\
\
  const url =\
  `https://www.google.com/maps/search/?api=1&query=$\{encodeURIComponent(place)\}`;\
\
  window.open(\
    url,\
    "_blank"\
  );\
\
\}\
\
// ======================\
// Share\
// ======================\
\
async function shareTrip()\{\
\
  if(\
    navigator.share\
  )\{\
\
    await navigator.share(\{\
\
      title:\
      "\uc0\u38364 \u35199 \u21021 \u22799 \u28459 \u36938 ",\
\
      text:\
      "\uc0\u25105 \u30340 \u22823 \u38442 \u20140 \u37117 \u22856 \u33391 \u34892 \u31243 ",\
\
      url:\
      window.location.href\
\
    \});\
\
  \}else\{\
\
    alert(\
      "\uc0\u27492 \u35037 \u32622 \u19981 \u25903 \u25588 \u20998 \u20139 \u21151 \u33021 "\
    );\
\
  \}\
\
\}\
\
// ======================\
// Ledger\
// ======================\
\
function addExpense()\{\
\
  const name =\
  document\
  .getElementById(\
    "expense-name"\
  ).value;\
\
  const amount =\
  parseFloat(\
  document\
  .getElementById(\
    "expense-amount"\
  ).value);\
\
  if(\
    !name ||\
    !amount\
  ) return;\
\
  expenses.unshift(\{\
\
    id:\
    Date.now(),\
\
    name,\
\
    amount\
\
  \});\
\
  localStorage.setItem(\
    "trip_expenses",\
    JSON.stringify(expenses)\
  );\
\
  document\
  .getElementById(\
    "expense-name"\
  ).value="";\
\
  document\
  .getElementById(\
    "expense-amount"\
  ).value="";\
\
  renderExpenses();\
\
\}\
\
function renderExpenses()\{\
\
  const container =\
  document.getElementById(\
    "expense-list"\
  );\
\
  container.innerHTML="";\
\
  let totalJPY = 0;\
\
  expenses.forEach(item=>\{\
\
    totalJPY +=\
    item.amount;\
\
    const div =\
    document.createElement(\
      "div"\
    );\
\
    div.className =\
    "expense-item";\
\
    div.innerHTML = `\
\
      <div>\
\
        <div class="expense-title">\
        $\{item.name\}\
        </div>\
\
      </div>\
\
      <div class="expense-amount">\
\
      \'a5$\{item.amount\}\
\
      </div>\
\
    `;\
\
    container.appendChild(\
      div\
    );\
\
  \});\
\
  document\
  .getElementById(\
    "total-jpy"\
  )\
  .innerText =\
  `\'a5$\{totalJPY.toLocaleString()\}`;\
\
  const twd =\
  Math.round(\
    totalJPY * 0.22\
  );\
\
  document\
  .getElementById(\
    "total-twd"\
  )\
  .innerText =\
  `NT$$\{twd.toLocaleString()\}`;\
\
\}\
\
// ======================\
// Init\
// ======================\
\
renderDayTabs();\
renderDay(0);\
renderToday();\
renderExpenses();}