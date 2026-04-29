const members = [
  {
    name: "宋怀德",
    branch: "长房",
    generation: "德字辈",
    city: "福建福州",
    location: "鼓楼区",
    role: "家族长辈",
    birthday: "1938-08-12",
    relation: "第一代记录人",
    note: "参与整理早期族谱，保存了多本老相册。"
  },
  {
    name: "宋书明",
    branch: "长房",
    generation: "书字辈",
    city: "浙江杭州",
    location: "西湖区",
    role: "资料管理员",
    birthday: "1966-03-28",
    relation: "宋怀德长子",
    note: "负责收集各支系成员资料与活动照片。"
  },
  {
    name: "宋书兰",
    branch: "二房",
    generation: "书字辈",
    city: "广东深圳",
    location: "南山区",
    role: "活动联络",
    birthday: "1969-11-04",
    relation: "宋怀德侄女",
    note: "每年组织春节家庭聚餐和节日问候。"
  },
  {
    name: "宋景然",
    branch: "长房",
    generation: "景字辈",
    city: "上海",
    location: "徐汇区",
    role: "影像整理",
    birthday: "1992-06-18",
    relation: "宋书明之子",
    note: "将旧照片扫描归档，并维护线上相册。"
  },
  {
    name: "宋景怡",
    branch: "二房",
    generation: "景字辈",
    city: "成都",
    location: "武侯区",
    role: "故事采编",
    birthday: "1995-01-23",
    relation: "宋书兰之女",
    note: "负责采访长辈，整理家族口述历史。"
  },
  {
    name: "宋安琪",
    branch: "海外",
    generation: "安字辈",
    city: "新加坡",
    location: "淡滨尼",
    role: "海外联络",
    birthday: "2008-09-07",
    relation: "第四代成员",
    note: "记录海外成员近况，参与线上家族聚会。"
  },
  {
    name: "宋书远",
    branch: "三房",
    generation: "书字辈",
    city: "厦门",
    location: "思明区",
    role: "祠堂事务",
    birthday: "1971-05-16",
    relation: "三房代表",
    note: "协助维护祖居和清明祭祖安排。"
  },
  {
    name: "宋景和",
    branch: "三房",
    generation: "景字辈",
    city: "南京",
    location: "秦淮区",
    role: "技术维护",
    birthday: "1998-12-02",
    relation: "宋书远之子",
    note: "负责网站技术维护和数据备份。"
  }
];

const branches = [
  {
    name: "长房",
    origin: "福建福州",
    base: "福州 · 杭州 · 上海",
    contact: "宋书明",
    count: 28,
    focus: "族谱资料、旧照片整理",
    note: "以祖居资料保存为主，负责统筹成员档案和重要文献扫描。"
  },
  {
    name: "二房",
    origin: "福建福州",
    base: "深圳 · 成都",
    contact: "宋书兰",
    count: 19,
    focus: "活动联络、节日聚会",
    note: "长期负责春节、重阳等家庭活动联络，维护年轻成员通讯录。"
  },
  {
    name: "三房",
    origin: "福建福州",
    base: "厦门 · 南京",
    contact: "宋书远",
    count: 16,
    focus: "祖居维护、祭祖事务",
    note: "保留祖居与祠堂事务记录，负责清明祭祖时间和现场安排。"
  },
  {
    name: "海外",
    origin: "福建福州",
    base: "新加坡 · 温哥华",
    contact: "宋安琪",
    count: 11,
    focus: "海外成员、线上团聚",
    note: "记录海外成员近况，推动远程视频聚会和跨时区祝福。"
  }
];

const stories = [
  ["一只木箱里的旧族谱", "1956 年，祖父从祖居带出一只木箱，里面保存着手抄族谱、地契和几封家书。"],
  ["从闽江边到南方海港", "改革开放后，二房几位长辈南下创业，也把家族聚会的传统带到了新的城市。"],
  ["每年除夕的一通电话", "即使亲人分居各地，除夕夜向长辈问安的电话一直没有断过。"]
];

const events = [
  ["2026-04", "清明家族聚会", "祭祖、合影、午宴与新成员资料补充。"],
  ["2026-08", "暑期青年见面会", "景字辈、安字辈成员分享学习与工作近况。"],
  ["2027-02", "春节团圆宴", "各支系共同准备年夜饭和家族年度影像回顾。"]
];

const dates = [
  ["03-28", "宋书明生日", "长房 · 书字辈"],
  ["04-05", "清明祭祖", "全体家族成员"],
  ["08-12", "宋怀德生日", "家族长辈"],
  ["11-04", "宋书兰生日", "二房 · 书字辈"]
];

const photos = [
  ["assets/family-hero.png", "老相册整理", "2026 · 家族档案"],
  ["assets/family-hero.png", "清明合影", "2025 · 福州"],
  ["assets/family-hero.png", "春节团圆饭", "2024 · 杭州"],
  ["assets/family-hero.png", "祖居旧物", "1968 · 老宅"],
  ["assets/family-hero.png", "青年线上会", "2026 · 线上"]
];

const tree = [
  ["宋怀德", "陈素珍"],
  ["宋书明", "宋书兰", "宋书远"],
  ["宋景然", "宋景怡", "宋景和"],
  ["宋安琪"]
];

const memberGrid = document.querySelector("#memberGrid");
const searchInput = document.querySelector("#memberSearch");
const chips = document.querySelectorAll(".chip");
const dialog = document.querySelector("#memberDialog");
const dialogContent = document.querySelector("#dialogContent");
let activeFilter = "全部";

function renderMembers() {
  const term = searchInput.value.trim().toLowerCase();
  const visibleMembers = members.filter((member) => {
    const matchesFilter = activeFilter === "全部" || member.branch === activeFilter;
    const text = `${member.name} ${member.branch} ${member.generation} ${member.city} ${member.location}`.toLowerCase();
    return matchesFilter && text.includes(term);
  });

  memberGrid.innerHTML = visibleMembers
    .map(
      (member, index) => `
        <article class="member-card" tabindex="0" role="button" data-index="${members.indexOf(member)}">
          <div class="avatar">${member.name.slice(0, 1)}</div>
          <h3>${member.name}</h3>
          <div class="meta">${member.generation} · ${member.city}${member.location ? ` · ${member.location}` : ""}</div>
          <div class="tag-row">
            <span class="tag">${member.branch}</span>
            <span class="tag">${member.role}</span>
          </div>
        </article>
      `
    )
    .join("");

  if (!visibleMembers.length) {
    memberGrid.innerHTML = `<p class="meta">没有找到匹配的成员。</p>`;
  }
}

function openMember(index) {
  const member = members[index];
  dialogContent.innerHTML = `
    <div class="avatar">${member.name.slice(0, 1)}</div>
    <h2>${member.name}</h2>
    <p class="meta">${member.branch} · ${member.generation} · ${member.city}${member.location ? ` · ${member.location}` : ""}</p>
    <p><strong>关系：</strong>${member.relation}</p>
    <p><strong>生日：</strong>${member.birthday}</p>
    <p><strong>说明：</strong>${member.note}</p>
  `;
  dialog.showModal();
}

function renderBranches() {
  renderCards(
    "#branchGrid",
    branches,
    (branch) => `
      <article class="branch-card">
        <div class="branch-topline">
          <span class="branch-badge">${branch.name}</span>
          <strong>${branch.count} 人</strong>
        </div>
        <h3>${branch.base}</h3>
        <dl>
          <div>
            <dt>祖籍</dt>
            <dd>${branch.origin}</dd>
          </div>
          <div>
            <dt>联络人</dt>
            <dd>${branch.contact}</dd>
          </div>
          <div>
            <dt>主要事务</dt>
            <dd>${branch.focus}</dd>
          </div>
        </dl>
        <p>${branch.note}</p>
      </article>
    `
  );
}

function renderTree() {
  document.querySelector("#treeBoard").innerHTML = tree
    .map(
      (level) => `
        <div class="tree-level">
          ${level
            .map(
              (name) => `
                <div class="tree-node">
                  <strong>${name}</strong>
                  <span class="meta">${members.find((item) => item.name === name)?.generation || "家族成员"}</span>
                </div>
              `
            )
            .join("")}
        </div>
      `
    )
    .join("");
}

function renderCards(selector, items, template) {
  document.querySelector(selector).innerHTML = items.map(template).join("");
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    activeFilter = chip.dataset.filter;
    renderMembers();
  });
});

searchInput.addEventListener("input", renderMembers);

memberGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".member-card");
  if (card) openMember(Number(card.dataset.index));
});

memberGrid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  const card = event.target.closest(".member-card");
  if (card) openMember(Number(card.dataset.index));
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());

document.querySelector(".nav-toggle").addEventListener("click", (event) => {
  const nav = document.querySelector(".nav-links");
  nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", nav.classList.contains("open"));
});

document.querySelector(".nav-links").addEventListener("click", (event) => {
  if (!event.target.matches("a")) return;
  const nav = document.querySelector(".nav-links");
  const toggle = document.querySelector(".nav-toggle");
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
});

document.querySelector("#shufflePhotos").addEventListener("click", () => {
  photos.push(photos.shift());
  renderGallery();
});

document.querySelector("#expandTree").addEventListener("click", () => {
  document.querySelector("#treeBoard").scrollTo({ left: 0, behavior: "smooth" });
});

function renderGallery() {
  renderCards(
    "#galleryGrid",
    photos,
    ([src, title, meta]) => `
      <article class="photo-card">
        <img src="${src}" alt="${title}" />
        <div>
          <h3>${title}</h3>
          <span>${meta}</span>
        </div>
      </article>
    `
  );
}

document.querySelector("#memberCount").textContent = members.length;
document.querySelector("#branchCount").textContent = branches.length;
renderMembers();
renderBranches();
renderTree();
renderGallery();
renderCards(
  "#storyList",
  stories,
  ([title, body]) => `
    <article class="story-card">
      <h3>${title}</h3>
      <p>${body}</p>
    </article>
  `
);
renderCards(
  "#eventTimeline",
  events,
  ([date, title, body]) => `
    <article class="event-card">
      <span class="event-date">${date}</span>
      <h3>${title}</h3>
      <p>${body}</p>
    </article>
  `
);
renderCards(
  "#dateList",
  dates,
  ([date, title, body]) => `
    <article class="date-card">
      <time>${date}</time>
      <div>
        <h3>${title}</h3>
        <p>${body}</p>
      </div>
    </article>
  `
);
