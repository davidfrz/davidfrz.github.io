(() => {
  const translations = {
    en: {
      skip: 'Skip to content', navAbout: 'About', navPublications: 'Publications', navCompetitions: 'Competitions',
      role: 'Ph.D. Student', affiliation: 'College of Computer Science<br>Chongqing University', email: 'Email',
      aboutHeading: 'About me',
      bio: 'I am a second-year Ph.D. student in the College of Computer Science at Chongqing University. My research interests include large language models, LLM agents, multi-agent systems, and computer vision.',
      researchLabel: 'Research interests', interests: 'Large language models / LLM agents / Multi-agent systems / Computer vision',
      publicationsHeading: 'Publications', downloadBib: 'Download BibTeX', paper: 'Paper', accepted: 'Accepted', firstAuthor: 'Runze Fan (first author)',
      competitionsHeading: 'Competitions', competitionTeam: 'Team jsy',
      minicpmName: 'MiniCPM × Ascend Inference Optimization and Application Innovation Challenge',
      minicpmTrack: 'llama.cpp-omni track · Team jsy', minicpmResult: '3rd place',
      taacName: 'Tencent Advertising Algorithm Competition (TAAC)', taacResult: '16th place',
      kuaishouName: 'Kuaishou LLM-Rec Challenge', kuaishouResult: '27th place',
      visitorsLabel: 'Visitors', viewsLabel: 'Views',
      footer: 'Runze Fan · Chongqing University', updated: 'Updated December 2026'
    },
    zh: {
      skip: '跳转到正文', navAbout: '关于', navPublications: '论文', navCompetitions: '竞赛',
      role: '博士研究生', affiliation: '重庆大学<br>计算机学院', email: '邮箱', aboutHeading: '关于我',
      bio: '我是范润泽，现为重庆大学计算机学院博士二年级学生。我的研究兴趣包括大语言模型、LLM 智能体、多智能体系统与计算机视觉。',
      researchLabel: '研究方向', interests: '大语言模型 / LLM 智能体 / 多智能体系统 / 计算机视觉',
      publicationsHeading: '学术论文', downloadBib: '下载 BibTeX', paper: '论文', accepted: '已接收', firstAuthor: '范润泽（第一作者）',
      competitionsHeading: '竞赛成绩', competitionTeam: 'jsy 队',
      minicpmName: 'MiniCPM × 昇腾推理优化与应用创新挑战赛',
      minicpmTrack: 'llama.cpp-omni 子赛道 · jsy 队', minicpmResult: '第 3 名',
      taacName: '腾讯广告算法大赛（TAAC）', taacResult: '第 16 名',
      kuaishouName: '快手探索者 LLM-Rec 挑战赛', kuaishouResult: '第 27 名',
      visitorsLabel: '访客', viewsLabel: '浏览',
      footer: '范润泽 · 重庆大学', updated: '更新于 2026 年 12 月'
    }
  };
  const languageButton = document.getElementById('language-toggle');
  const themeButton = document.getElementById('theme-toggle');
  const readPreference = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const savePreference = (key, value) => { try { localStorage.setItem(key, value); } catch { /* Preferences remain usable when storage is unavailable. */ } };
  let language = 'en';
  let theme = ['light', 'dark'].includes(readPreference('theme')) ? readPreference('theme') : 'auto';
  function setTheme() {
    if (theme === 'auto') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.dataset.theme = theme;
    themeButton.textContent = language === 'zh' ? ({ auto: '自动', light: '浅色', dark: '深色' })[theme] : ({ auto: 'Auto', light: 'Light', dark: 'Dark' })[theme];
    themeButton.setAttribute('aria-label', language === 'zh' ? '切换配色主题' : 'Change color theme');
  }
  function setLanguage() {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const value = translations[language][element.dataset.i18n];
      if (value === undefined) return;
      if (element.dataset.i18n === 'affiliation') element.innerHTML = value;
      else element.textContent = value;
    });
    document.querySelector('nav').setAttribute('aria-label', language === 'zh' ? '主导航' : 'Main navigation');
    document.querySelector('.profile').setAttribute('aria-label', language === 'zh' ? '个人资料' : 'Researcher profile');
    languageButton.textContent = language === 'zh' ? 'EN' : '中文';
    languageButton.setAttribute('aria-label', language === 'zh' ? 'Switch to English' : '切换到中文');
    document.title = language === 'zh' ? '范润泽 | 重庆大学' : 'Runze Fan | Chongqing University';
    setTheme();
  }
  languageButton.addEventListener('click', () => { language = language === 'en' ? 'zh' : 'en'; setLanguage(); });
  themeButton.addEventListener('click', () => { theme = ({ auto: 'light', light: 'dark', dark: 'auto' })[theme]; savePreference('theme', theme); setTheme(); });
  setLanguage();

  // Optional visitor counter (unique visitors + page views). The chip stays hidden
  // if the counting service is unreachable, so the page never shows a broken value.
  const visitorStats = document.getElementById('visitor-stats');
  async function loadVisitorStats() {
    if (!visitorStats) return;
    const counterBase = 'https://abacus.jasoncameron.dev';
    const namespace = 'davidfrz-homepage';
    try {
      const seen = readPreference('visitor-seen');
      const visitorsRequest = seen
        ? fetch(`${counterBase}/get/${namespace}/visitors`)
        : fetch(`${counterBase}/hit/${namespace}/visitors`);
      const [visitorsResponse, viewsResponse] = await Promise.all([
        visitorsRequest,
        fetch(`${counterBase}/hit/${namespace}/views`)
      ]);
      if (!visitorsResponse.ok || !viewsResponse.ok) return;
      const visitors = (await visitorsResponse.json()).value;
      const views = (await viewsResponse.json()).value;
      if (!seen) savePreference('visitor-seen', '1');
      document.getElementById('visitor-count').textContent = Number(visitors).toLocaleString('en-US');
      document.getElementById('view-count').textContent = Number(views).toLocaleString('en-US');
      visitorStats.hidden = false;
    } catch {
      /* Counter is a progressive enhancement; leave it hidden on failure. */
    }
  }
  loadVisitorStats();
})();
