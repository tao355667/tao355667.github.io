const chineseTranslations = {
  "skip": "跳至正文",
  "nav.about": "关于",
  "nav.publications": "学术成果",
  "name": "许辰涛",
  "otherName": "Chentao Xu",
  "role": "硕士研究生",
  "affiliation": "北京体育大学<br><span>电子信息 · 大数据技术与工程</span>",
  "location": "中国 · 北京",
  "zhihu": "知乎",
  "juejin": "掘金",
  "about": "关于我",
  "intro": "我是许辰涛，目前在北京体育大学攻读电子信息硕士学位，研究方向为远程光电容积脉搏波描记（rPPG）与深度学习，重点关注从视觉数据中提取微弱生理信号。",
  "interest.title": "研究兴趣",
  "interest.rppg": "远程光电容积脉搏波描记（rPPG）与生理感知",
  "interest.representation": "面向微弱与含噪信号的表征学习",
  "interest.dataCentric": "以数据为中心的深度学习",
  "education": "教育背景",
  "expected": "预计毕业",
  "education.bsu": "北京体育大学 <span class=\"degree\">硕士研究生</span>",
  "education.masterMajor": "电子信息（大数据技术与工程）",
  "education.average": "均分 88.27 / 100",
  "education.nuist": "南京信息工程大学 <span class=\"degree\">第二学士学位</span>",
  "education.cs": "计算机科学与技术",
  "education.jsu": "江苏大学 <span class=\"degree\">工学学士</span>",
  "education.agriculture": "农业机械化及其自动化",
  "publications": "学术成果",
  "underReview": "审稿中",
  "accepted": "已录用",
  "abstract": "研究摘要",
  "conference": "会议论文",
  "conference.title": "远程光电容积脉搏波描记法在生理信息监控中的应用与挑战",
  "conference.authors": "<strong>许辰涛</strong>，杨召阳",
  "conference.venue": "第十四届全国体育科学大会 · 体育工程分会 · 墙报交流",
  "conference.pages": "2025：11564–11565",
  "patent": "发明专利",
  "patent.status": "已公开",
  "patent.title": "一种非接触远程心率估计系统",
  "patent.authors": "北京体育大学 · 导师第一作者，本人第二作者",
  "patent.number": "申请号：202511619577.5 <span>2025.12.12</span>",
  "patent.link": "中国知网",
  "notFound.title": "页面未找到",
  "notFound.description": "这个页面可能已移动，或链接有误。",
  "notFound.home": "返回主页"
};

const localizedElements = [...document.querySelectorAll('[data-i18n]')];
const englishContents = new Map(localizedElements.map((element) => [element, element.innerHTML]));
const languageToggle = document.querySelector('.floating-language-toggle');
const attributeTranslations = [
  ['.site-name', 'aria-label', 'Chentao Xu, back to top', '许辰涛，返回主页'],
  ['.navigation', 'aria-label', 'Main navigation', '主导航'],
  ['.profile', 'aria-label', 'Profile', '个人资料'],
  ['.portrait', 'alt', 'Portrait of Chentao Xu', '许辰涛的照片'],
  ['.floating-actions', 'aria-label', 'Page controls', '页面操作'],
  ['.back-to-top', 'aria-label', 'Back to top', '回到顶部'],
  ['.back-to-top', 'title', 'Back to top', '回到顶部'],
];
let currentLanguage = 'en';

function setLanguage(language) {
  currentLanguage = language === 'zh' ? 'zh' : 'en';
  const chinese = currentLanguage === 'zh';
  document.documentElement.lang = chinese ? 'zh-CN' : 'en';
  for (const element of localizedElements) {
    // All markup comes from this site's own static translations.
    element.innerHTML = chinese
      ? chineseTranslations[element.dataset.i18n] ?? englishContents.get(element)
      : englishContents.get(element);
  }
  for (const [selector, attribute, english, chineseText] of attributeTranslations) {
    document.querySelector(selector)?.setAttribute(attribute, chinese ? chineseText : english);
  }
  const otherName = document.querySelector('.english-name');
  if (otherName) otherName.lang = chinese ? 'en' : 'zh-CN';
  const notFound = document.body.dataset.page === 'not-found';
  document.title = notFound
    ? (chinese ? '页面未找到 · 许辰涛' : 'Page Not Found · Chentao Xu')
    : (chinese ? '许辰涛 · 学术主页' : 'Chentao Xu · Academic Homepage');
  const description = chinese
    ? '许辰涛，北京体育大学电子信息硕士研究生。研究方向为远程光电容积脉搏波描记（rPPG）与深度学习，重点关注生理感知、面向微弱与含噪信号的表征学习以及以数据为中心的深度学习。'
    : 'Chentao Xu studies remote photoplethysmography (rPPG) and deep learning at Beijing Sport University, focusing on physiological sensing, subtle signal representation learning, and data-centric deep learning.';
  document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
  if (languageToggle) {
    languageToggle.querySelector('.floating-language-label').textContent = chinese ? 'EN' : '中';
    languageToggle.lang = chinese ? 'en' : 'zh-CN';
    languageToggle.setAttribute('aria-label', chinese ? 'Switch to English' : '切换为中文');
    languageToggle.title = chinese ? 'Switch to English' : '切换为中文';
    languageToggle.hidden = false;
  }
  document.dispatchEvent(new Event('languagechange'));
}

let savedLanguage = 'en';
try {
  if (localStorage.getItem('preferred-language') === 'zh') savedLanguage = 'zh';
} catch {
  // English remains usable when browser storage is unavailable.
}
setLanguage(savedLanguage);

languageToggle?.addEventListener('click', () => {
  setLanguage(currentLanguage === 'en' ? 'zh' : 'en');
  try {
    localStorage.setItem('preferred-language', currentLanguage);
  } catch {
    // Switching languages does not depend on persistent storage.
  }
});
