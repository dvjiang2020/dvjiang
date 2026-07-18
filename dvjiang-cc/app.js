


    window.__appJsLoaded = true;

    // 注册 Service Worker（PWA 离线支持）
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('service-worker.js').catch(err => console.warn('SW 注册失败', err));
      });
    }

    // ========== 通用工具函数 ==========
    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    const byId = id => document.getElementById(id);

    function load(key, fallback) {
      try {
        const v = localStorage.getItem(key);
        return v ? JSON.parse(v) : fallback;
      } catch { return fallback; }
    }

    function save(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {
        console.warn('localStorage 保存失败：', e);
      }
    }

    // 本地日期工具：避免 new Date('YYYY-MM-DD') 的 UTC 偏移导致差一天
    function parseLocalDate(dateStr) {
      const [y, m, d] = dateStr.split('-').map(Number);
      return new Date(y, m - 1, d);
    }

    function todayStr() {
      const d = new Date();
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    }

    function addDays(dateStr, n) {
      const d = parseLocalDate(dateStr);
      d.setDate(d.getDate() + n);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    }

    function diffDays(a, b) {
      return Math.round((parseLocalDate(b) - parseLocalDate(a)) / (1000 * 60 * 60 * 24));
    }

    function formatDate(dateStr) {
      const d = parseLocalDate(dateStr);
      const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
      return `${d.getMonth() + 1}月${d.getDate()}日 ${weekdays[d.getDay()]}`;
    }

    function newId(prefix = 'id') {
      return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
    }

    const quotes = [
      { text: "君子曰：学不可以已。青，取之于蓝，而青于蓝；冰，水为之，而寒于水。", source: "《劝学》", author: "荀子", dynasty: "战国", theme: "治学" },
      { text: "不积跬步，无以至千里；不积小流，无以成江海。骐骥一跃，不能十步；驽马十驾，功在不舍。", source: "《劝学》", author: "荀子", dynasty: "战国", theme: "坚持" },
      { text: "锲而舍之，朽木不折；锲而不舍，金石可镂。", source: "《劝学》", author: "荀子", dynasty: "战国", theme: "坚持" },
      { text: "吾尝终日而思矣，不如须臾之所学也；吾尝跂而望矣，不如登高之博见也。", source: "《劝学》", author: "荀子", dynasty: "战国", theme: "治学" },
      { text: "是故无冥冥之志者，无昭昭之明；无惛惛之事者，无赫赫之功。", source: "《劝学》", author: "荀子", dynasty: "战国", theme: "志向" },
      { text: "师者，所以传道受业解惑也。人非生而知之者，孰能无惑？", source: "《师说》", author: "韩愈", dynasty: "唐", theme: "治学" },
      { text: "闻道有先后，术业有专攻，如是而已。", source: "《师说》", author: "韩愈", dynasty: "唐", theme: "治学" },
      { text: "业精于勤，荒于嬉；行成于思，毁于随。", source: "《进学解》", author: "韩愈", dynasty: "唐", theme: "勤奋" },
      { text: "古之学者必有师。师者，所以传道受业解惑也。", source: "《师说》", author: "韩愈", dynasty: "唐", theme: "治学" },
      { text: "圣人无常师。孔子师郯子、苌弘、师襄、老聃。", source: "《师说》", author: "韩愈", dynasty: "唐", theme: "治学" },
      { text: "生于忧患，死于安乐。", source: "《孟子·告子下》", author: "孟子", dynasty: "战国", theme: "坚持" },
      { text: "故天将降大任于是人也，必先苦其心志，劳其筋骨，饿其体肤，空乏其身，行拂乱其所为。", source: "《孟子·告子下》", author: "孟子", dynasty: "战国", theme: "坚持" },
      { text: "人恒过，然后能改；困于心，衡于虑，而后作；征于色，发于声，而后喻。", source: "《孟子·告子下》", author: "孟子", dynasty: "战国", theme: "修身" },
      { text: "得道者多助，失道者寡助。寡助之至，亲戚畔之；多助之至，天下顺之。", source: "《孟子·公孙丑下》", author: "孟子", dynasty: "战国", theme: "修身" },
      { text: "天时不如地利，地利不如人和。", source: "《孟子·公孙丑下》", author: "孟子", dynasty: "战国", theme: "修身" },
      { text: "富贵不能淫，贫贱不能移，威武不能屈，此之谓大丈夫。", source: "《孟子·滕文公下》", author: "孟子", dynasty: "战国", theme: "志向" },
      { text: "鱼，我所欲也；熊掌，亦我所欲也。二者不可得兼，舍鱼而取熊掌者也。", source: "《鱼我所欲也》", author: "孟子", dynasty: "战国", theme: "修身" },
      { text: "生，亦我所欲也；义，亦我所欲也。二者不可得兼，舍生而取义者也。", source: "《鱼我所欲也》", author: "孟子", dynasty: "战国", theme: "志向" },
      { text: "非礼勿视，非礼勿听，非礼勿言，非礼勿动。", source: "《论语·颜渊》", author: "孔子", dynasty: "春秋", theme: "修身" },
      { text: "学而不思则罔，思而不学则殆。", source: "《论语·为政》", author: "孔子", dynasty: "春秋", theme: "治学" },
      { text: "三人行，必有我师焉。择其善者而从之，其不善者而改之。", source: "《论语·述而》", author: "孔子", dynasty: "春秋", theme: "治学" },
      { text: "温故而知新，可以为师矣。", source: "《论语·为政》", author: "孔子", dynasty: "春秋", theme: "治学" },
      { text: "知之为知之，不知为不知，是知也。", source: "《论语·为政》", author: "孔子", dynasty: "春秋", theme: "治学" },
      { text: "敏而好学，不耻下问。", source: "《论语·公冶长》", author: "孔子", dynasty: "春秋", theme: "治学" },
      { text: "学而不厌，诲人不倦。", source: "《论语·述而》", author: "孔子", dynasty: "春秋", theme: "治学" },
      { text: "发愤忘食，乐以忘忧，不知老之将至云尔。", source: "《论语·述而》", author: "孔子", dynasty: "春秋", theme: "勤奋" },
      { text: "己所不欲，勿施于人。", source: "《论语·颜渊》", author: "孔子", dynasty: "春秋", theme: "修身" },
      { text: "见贤思齐焉，见不贤而内自省也。", source: "《论语·里仁》", author: "孔子", dynasty: "春秋", theme: "修身" },
      { text: "士不可以不弘毅，任重而道远。仁以为己任，不亦重乎？", source: "《论语·泰伯》", author: "孔子", dynasty: "春秋", theme: "志向" },
      { text: "博学而笃志，切问而近思，仁在其中矣。", source: "《论语·子张》", author: "孔子", dynasty: "春秋", theme: "治学" },
      { text: "君子坦荡荡，小人长戚戚。", source: "《论语·述而》", author: "孔子", dynasty: "春秋", theme: "修身" },
      { text: "欲穷千里目，更上一层楼。", source: "《登鹳雀楼》", author: "王之涣", dynasty: "唐", theme: "志向" },
      { text: "不以物喜，不以己悲。居庙堂之高则忧其民，处江湖之远则忧其君。", source: "《岳阳楼记》", author: "范仲淹", dynasty: "宋", theme: "修身" },
      { text: "先天下之忧而忧，后天下之乐而乐。", source: "《岳阳楼记》", author: "范仲淹", dynasty: "宋", theme: "志向" },
      { text: "夫夷以近，则游者众；险以远，则至者少。", source: "《游褒禅山记》", author: "王安石", dynasty: "宋", theme: "坚持" },
      { text: "世之奇伟、瑰怪、非常之观，常在于险远，而人之所罕至焉。", source: "《游褒禅山记》", author: "王安石", dynasty: "宋", theme: "坚持" },
      { text: "尽吾志也而不能至者，可以无悔矣，其孰能讥之乎？", source: "《游褒禅山记》", author: "王安石", dynasty: "宋", theme: "坚持" },
      { text: "六国破灭，非兵不利，战不善，弊在赂秦。", source: "《六国论》", author: "苏洵", dynasty: "宋", theme: "治学" },
      { text: "苟以天下之大，下而从六国破亡之故事，是又在六国下矣。", source: "《六国论》", author: "苏洵", dynasty: "宋", theme: "治学" },
      { text: "仁不在焉，义不在焉；以其乃华山之阳名之也。", source: "《游褒禅山记》", author: "王安石", dynasty: "宋", theme: "治学" },
      { text: "秦人不暇自哀，而后人哀之；后人哀之而不鉴之，亦使后人而复哀后人也。", source: "《阿房宫赋》", author: "杜牧", dynasty: "唐", theme: "治学" },
      { text: "灭六国者六国也，非秦也；族秦者秦也，非天下也。", source: "《阿房宫赋》", author: "杜牧", dynasty: "唐", theme: "治学" },
      { text: "老当益壮，宁移白首之心？穷且益坚，不坠青云之志。", source: "《滕王阁序》", author: "王勃", dynasty: "唐", theme: "志向" },
      { text: "落霞与孤鹜齐飞，秋水共长天一色。", source: "《滕王阁序》", author: "王勃", dynasty: "唐", theme: "治学" },
      { text: "古之立大事者，不惟有超世之才，亦必有坚忍不拔之志。", source: "《晁错论》", author: "苏轼", dynasty: "宋", theme: "志向" },
      { text: "博观而约取，厚积而薄发。", source: "《稼说送张琥》", author: "苏轼", dynasty: "宋", theme: "治学" },
      { text: "犯其至难而图其至远。", source: "《思治论》", author: "苏轼", dynasty: "宋", theme: "志向" },
      { text: "夫君子之行，静以修身，俭以养德。非淡泊无以明志，非宁静无以致远。", source: "《诫子书》", author: "诸葛亮", dynasty: "三国", theme: "修身" },
      { text: "非学无以广才，非志无以成学。淫慢则不能励精，险躁则不能治性。", source: "《诫子书》", author: "诸葛亮", dynasty: "三国", theme: "治学" },
      { text: "年与时驰，意与日去，遂成枯落，多不接世，悲守穷庐，将复何及！", source: "《诫子书》", author: "诸葛亮", dynasty: "三国", theme: "惜时" },
      { text: "有志者，事竟成，破釜沉舟，百二秦关终属楚；苦心人，天不负，卧薪尝胆，三千越甲可吞吴。", source: "《自勉联》", author: "蒲松龄", dynasty: "清", theme: "志向" },
      { text: "天下事有难易乎？为之，则难者亦易矣；不为，则易者亦难矣。", source: "《为学一首示子侄》", author: "彭端淑", dynasty: "清", theme: "坚持" },
      { text: "人之为学有难易乎？学之，则难者亦易矣；不学，则易者亦难矣。", source: "《为学一首示子侄》", author: "彭端淑", dynasty: "清", theme: "治学" },
      { text: "长风破浪会有时，直挂云帆济沧海。", source: "《行路难·其一》", author: "李白", dynasty: "唐", theme: "志向" },
      { text: "会当凌绝顶，一览众山小。", source: "《望岳》", author: "杜甫", dynasty: "唐", theme: "志向" },
      { text: "春蚕到死丝方尽，蜡炬成灰泪始干。", source: "《无题·相见时难别亦难》", author: "李商隐", dynasty: "唐", theme: "坚持" },
      { text: "纤云弄巧，飞星传恨，银汉迢迢暗度。", source: "《鹊桥仙·纤云弄巧》", author: "秦观", dynasty: "宋", theme: "修身" },
      { text: "千磨万击还坚劲，任尔东西南北风。", source: "《竹石》", author: "郑燮", dynasty: "清", theme: "坚持" },
      { text: "沉舟侧畔千帆过，病树前头万木春。", source: "《酬乐天扬州初逢席上见赠》", author: "刘禹锡", dynasty: "唐", theme: "坚持" },
      { text: "不畏浮云遮望眼，自缘身在最高层。", source: "《登飞来峰》", author: "王安石", dynasty: "宋", theme: "志向" },
      { text: "纸上得来终觉浅，绝知此事要躬行。", source: "《冬夜读书示子聿》", author: "陆游", dynasty: "宋", theme: "治学" },
      { text: "问渠那得清如许？为有源头活水来。", source: "《观书有感·其一》", author: "朱熹", dynasty: "宋", theme: "治学" },
      { text: "黑发不知勤学早，白首方悔读书迟。", source: "《劝学》", author: "颜真卿", dynasty: "唐", theme: "惜时" },
      { text: "少年易老学难成，一寸光阴不可轻。", source: "《劝学诗》", author: "朱熹", dynasty: "宋", theme: "惜时" },
      { text: "及时当勉励，岁月不待人。", source: "《杂诗》", author: "陶渊明", dynasty: "东晋", theme: "惜时" },
      { text: "莫等闲，白了少年头，空悲切。", source: "《满江红·写怀》", author: "岳飞", dynasty: "宋", theme: "惜时" },
      { text: "路漫漫其修远兮，吾将上下而求索。", source: "《离骚》", author: "屈原", dynasty: "战国", theme: "坚持" },
      { text: "天行健，君子以自强不息。", source: "《周易》", author: "佚名", dynasty: "先秦", theme: "坚持" },
      { text: "地势坤，君子以厚德载物。", source: "《周易》", author: "佚名", dynasty: "先秦", theme: "修身" },
      { text: "博学之，审问之，慎思之，明辨之，笃行之。", source: "《中庸》", author: "子思", dynasty: "先秦", theme: "治学" },
      { text: "业精于勤，荒于嬉；行成于思，毁于随。", source: "《进学解》", author: "韩愈", dynasty: "唐", theme: "勤奋" },
      { text: "书山有路勤为径，学海无涯苦作舟。", source: "《古今贤文》", author: "韩愈", dynasty: "唐", theme: "勤奋" },
      { text: "宝剑锋从磨砺出，梅花香自苦寒来。", source: "《警世贤文》", author: "佚名", dynasty: "明", theme: "勤奋" },
      { text: "穷且益坚，不坠青云之志。", source: "《滕王阁序》", author: "王勃", dynasty: "唐", theme: "志向" },
      { text: "志不强者智不达，言不信者行不果。", source: "《墨子·修身》", author: "墨子", dynasty: "战国", theme: "志向" },
      { text: "千里之行，始于足下。", source: "《道德经》", author: "老子", dynasty: "先秦", theme: "坚持" },
      { text: "锲而舍之，朽木不折；锲而不舍，金石可镂。", source: "《劝学》", author: "荀子", dynasty: "战国", theme: "坚持" },
      { text: "吾生也有涯，而知也无涯。", source: "《庄子·养生主》", author: "庄子", dynasty: "战国", theme: "治学" }
    ];

    // 移除 quotes 中的重复条目，保留第一次出现的顺序
    (function dedupeQuotes() {
      const seen = new Set();
      const unique = [];
      for (const q of quotes) {
        const t = q.text.trim();
        if (!seen.has(t)) {
          seen.add(t);
          unique.push(q);
        }
      }
      quotes.length = 0;
      quotes.push(...unique);
    })();

    const defaultParts = [
      { id: 'ch01', name: 'CH01 你好，ClaudeCode', hours: 7, deadline: '' },
      { id: 'ch02', name: 'CH02 Claude Code 的最佳工具链', hours: 6, deadline: '' },
      { id: 'ch03', name: 'CH03 混合智能工作模式（上）', hours: 7, deadline: '' },
      { id: 'ch04', name: 'CH04 混合智能工作模式（下）', hours: 7, deadline: '' },
      { id: 'ch05', name: 'CH05 Hook 及其它', hours: 7, deadline: '' },
      { id: 'ch06', name: 'CH06 Agent：定义 AI 的角色与行为', hours: 7, deadline: '' },
      { id: 'ch07', name: 'CH07 Claude Code 的未来', hours: 4, deadline: '' }
    ];

    function migrateParts(saved) {
      if (!Array.isArray(saved)) return JSON.parse(JSON.stringify(defaultParts));
      return saved.map((p, i) => ({
        id: p.id || defaultParts[i]?.id || `ch${String(i+1).padStart(2,'0')}`,
        name: p.name || defaultParts[i]?.name || `CH${i+1}`,
        hours: parseFloat(p.hours) || 0,
        deadline: p.deadline || ''
      }));
    }

    function migrateTask(task) {
      if (!task) return null;
      if (Array.isArray(task.children)) {
        return {
          id: task.id || `${newId('task')}`,
          name: task.name || '任务',
          hours: parseFloat(task.hours) || 0,
          partId: task.partId || '',
          expanded: task.expanded !== false,
          children: task.children.map(migrateTask).filter(Boolean)
        };
      }
      return {
        id: task.id || `${newId('task')}`,
        name: task.name || '任务',
        hours: parseFloat(task.hours) || 0,
        partId: task.partId || '',
        expanded: true,
        children: []
      };
    }

    function migrateSchedule(saved) {
      if (!Array.isArray(saved)) return null;
      return saved.map(day => ({
        date: day.date,
        rest: !!day.rest,
        hours: parseFloat(day.hours) || 0,
        quote: day.quote || null,
        tasks: Array.isArray(day.tasks) ? day.tasks.map(migrateTask).filter(Boolean) : []
      }));
    }

    let mainTitle = load('planner_main_title', '从零开始，在开学前基本掌握 Claude Code');
    let plans = load('planner_plans', [
      {
        id: 'plan_default',
        title: 'Claude Code 暑假学习计划',
        active: true,
        parts: migrateParts(load('planner_parts_legacy', null)),
        schedule: migrateSchedule(load('planner_schedule_legacy', null)),
        completedDays: load('planner_completed_legacy', [])
      }
    ]);

    /* 扩展名言库支持持久化 */
    const savedQuotes = load('planner_quotes', null);
    if (savedQuotes && savedQuotes.length) {
      const existingTexts = new Set(quotes.map(q => q.text.trim()));
      savedQuotes.forEach(q => {
        if (!existingTexts.has(q.text.trim())) quotes.push(q);
      });
    }

    /* 迁移旧版单一计划数据 */
    if (!load('planner_plans_migrated', false)) {
      const legacyParts = migrateParts(load('planner_parts', null));
      const legacySchedule = migrateSchedule(load('planner_schedule', null));
      const legacyCompleted = load('planner_completed', []);
      if (legacyParts && legacyParts.length) {
        plans[0].parts = legacyParts;
        plans[0].schedule = legacySchedule;
        plans[0].completedDays = legacyCompleted;
        save('planner_plans', plans);
        save('planner_plans_migrated', true);
      }
    }

    let currentPlanId = load('planner_current_plan', plans[0]?.id || 'plan_default');
    let currentPlan = plans.find(p => p.id === currentPlanId) || plans[0];
    let parts = currentPlan.parts;
    let scheduleData = currentPlan.schedule;
    let completedDays = currentPlan.completedDays;
    let quoteTheme = load('planner_quote_theme', 'all');
    let quoteDisplay = load('planner_quote_display', 'daily');
    let expandedEditDate = load('planner_expanded_edit', null);

    const mainTitleInput = byId('main-title');
    const startDateInput = byId('start-date');
    const endDateInput = byId('end-date');
    const dailyHoursInput = byId('daily-hours');
    const dailyHoursValue = byId('daily-hours-value');
    const bufferRateInput = byId('buffer-rate');
    const bufferRateValue = byId('buffer-rate-value');
    const quoteThemeSelect = byId('quote-theme');
    const quoteDisplaySelect = byId('quote-display');
    const partsList = byId('parts-list');
    const totalHoursEl = byId('total-hours');
    const currentPlanNameEl = byId('current-plan-name');
    const generateBtn = byId('generate-btn');
    const resultCard = byId('result-card');
    const statsEl = byId('stats');
    const progressFill = byId('progress-fill');
    const milestonesEl = byId('milestones');
    const scheduleEl = byId('schedule');
    const exportBtn = byId('export-btn');
    const resetAllBtn = byId('reset-all-btn');
    const regenerateQuotesBtn = byId('regenerate-quotes-btn');
    const plansTreeEl = byId('plans-tree');
    const addPlanBtn = byId('add-plan-btn');
    const overviewPlaceholder = byId('overview-placeholder');
    const dailyCard = byId('daily-card');
    const dailyPlaceholder = byId('daily-placeholder');
    const timerInputs = byId('timer-inputs');

    const today = todayStr();

    function updateMainTitle() {
      if (currentPlan) {
        mainTitleInput.value = currentPlan.title || '未命名计划';
      } else {
        mainTitleInput.value = mainTitle;
      }
    }

    function updateCurrentPlanNameBadge() {
      if (currentPlanNameEl) {
        currentPlanNameEl.textContent = `当前计划：${currentPlan?.title || '未命名计划'}`;
      }
    }

    updateMainTitle();
    updateCurrentPlanNameBadge();

    startDateInput.value = load('planner_start', today);
    endDateInput.value = load('planner_end', '2026-09-01');
    dailyHoursInput.value = load('planner_daily', 1.5);
    bufferRateInput.value = load('planner_buffer', 15);
    quoteThemeSelect.value = quoteTheme;
    quoteDisplaySelect.value = quoteDisplay;

    const savedRestDays = load('planner_rest', [6]);

    function syncCurrentPlan() {
      if (currentPlan) {
        currentPlan.parts = parts;
        currentPlan.schedule = scheduleData;
        currentPlan.completedDays = completedDays;
      }
      save('planner_plans', plans);
    }

    function switchPlan(planId) {
      currentPlanId = planId;
      currentPlan = plans.find(p => p.id === currentPlanId) || plans[0];
      parts = currentPlan.parts;
      scheduleData = currentPlan.schedule;
      completedDays = currentPlan.completedDays;
      save('planner_current_plan', currentPlanId);
      updateMainTitle();
      updateCurrentPlanNameBadge();
      renderParts();
      if (scheduleData) renderResult();
      else {
        resultCard.classList.add('hidden');
        overviewPlaceholder?.classList.remove('hidden');
        dailyCard?.classList.add('hidden');
        dailyPlaceholder?.classList.remove('hidden');
      }
    }

    function createPlan(parentId = null) {
      // 新创建的计划继承当前计划的 parts，让用户可以基于当前内容修改；
      // 如果当前计划不存在，则使用默认课程。
      const inheritedParts = currentPlan
        ? JSON.parse(JSON.stringify(currentPlan.parts))
        : JSON.parse(JSON.stringify(defaultParts));
      const newPlan = {
        id: newId('plan'),
        title: parentId ? '子计划' : '新计划',
        parentId,
        active: true,
        parts: inheritedParts,
        schedule: null,
        completedDays: []
      };
      plans.push(newPlan);
      save('planner_plans', plans);
      return newPlan;
    }

    /* 分区导航：每次只显示一个面板 */
    const viewport = byId('viewport');
    const bottomNav = byId('bottom-nav');
    const navItems = bottomNav.querySelectorAll('.nav-item');
    const panels = document.querySelectorAll('.panel');
    const PANEL_COUNT = 6;
    let currentPanel = load('planner_panel', 0);
    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;

    function goToPanel(index) {
      const target = Math.max(0, Math.min(PANEL_COUNT - 1, index));
      currentPanel = target;
      panels.forEach((p, i) => {
        p.classList.toggle('active', i === currentPanel);
      });
      navItems.forEach((item, i) => {
        item.classList.toggle('active', i === currentPanel);
      });
      save('planner_panel', currentPanel);
    }

    navItems.forEach(item => {
      item.addEventListener('click', () => {
        goToPanel(parseInt(item.dataset.index));
      });
    });

    viewport.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    viewport.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].screenX;
      touchEndY = e.changedTouches[0].screenY;
      const diffX = touchStartX - touchEndX;
      const diffY = touchStartY - touchEndY;
      // 水平滑动超过 50px，且明显大于垂直滑动时才切换面板，避免上下滚动误触
      if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY) * 1.5) {
        if (diffX > 0 && currentPanel < PANEL_COUNT - 1) goToPanel(currentPanel + 1);
        else if (diffX < 0 && currentPanel > 0) goToPanel(currentPanel - 1);
      }
    }, { passive: true });

    goToPanel(currentPanel);
    document.querySelectorAll('.rest-day').forEach(cb => {
      cb.checked = savedRestDays.includes(parseInt(cb.value));
    });

    function updateRangeLabels() {
      dailyHoursValue.textContent = `${parseFloat(dailyHoursInput.value).toFixed(1)} 小时/天`;
      bufferRateValue.textContent = `${bufferRateInput.value}%`;
    }
    updateRangeLabels();

    function renderParts() {
      partsList.innerHTML = `
        <div class="part-header">
          <span>📖 课程内容</span>
          <span>⏱️ 预估时长</span>
          <span>📅 截止日期</span>
          <span>⚙️ 操作</span>
        </div>
      `;
      let total = 0;
      if (parts.length === 0) {
        const emptyRow = document.createElement('div');
        emptyRow.className = 'note';
        emptyRow.style.cssText = 'margin-top: 10px; padding: 14px;';
        emptyRow.textContent = '该计划暂无任务内容，点击“➕ 添加课程模块”开始添加。';
        partsList.appendChild(emptyRow);
      }
      parts.forEach((part, index) => {
        total += parseFloat(part.hours) || 0;
        const row = document.createElement('div');
        row.className = 'part-item';
        row.dataset.index = index;
        row.innerHTML = `
          <input type="text" value="${escapeHtml(part.name)}" data-index="${index}" class="part-name" placeholder="课程名称">
          <input type="number" min="0" step="0.5" value="${part.hours}" data-index="${index}" class="part-hours" placeholder="时长">
          <input type="date" value="${part.deadline || ''}" data-index="${index}" class="part-deadline" placeholder="截止日期">
          <div class="part-actions">
            <button class="btn btn-secondary btn-sm move-up" data-index="${index}" ${index === 0 ? 'disabled' : ''}>⬆️</button>
            <button class="btn btn-secondary btn-sm move-down" data-index="${index}" ${index === parts.length - 1 ? 'disabled' : ''}>⬇️</button>
            <button class="btn btn-secondary btn-sm insert-part" data-index="${index}">➕</button>
            <button class="btn btn-danger btn-sm delete-part" data-index="${index}">🗑</button>
          </div>
        `;
        partsList.appendChild(row);
      });
      totalHoursEl.textContent = total.toFixed(1);

      partsList.querySelectorAll('.move-up').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.index);
          if (idx > 0) {
            [parts[idx - 1], parts[idx]] = [parts[idx], parts[idx - 1]];
            syncCurrentPlan();
            renderParts();
          }
        });
      });

      partsList.querySelectorAll('.move-down').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.index);
          if (idx < parts.length - 1) {
            [parts[idx], parts[idx + 1]] = [parts[idx + 1], parts[idx]];
            syncCurrentPlan();
            renderParts();
          }
        });
      });

      partsList.querySelectorAll('.insert-part').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.index);
          const partId = newId('part');
          parts.splice(idx + 1, 0, { id: partId, name: `新课程模块 ${parts.length + 1}`, hours: 4, deadline: '' });
          syncCurrentPlan();
          renderParts();
        });
      });

      partsList.querySelectorAll('.delete-part').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.index);
          if (confirm(`确定删除「${parts[idx].name}」吗？`)) {
            parts.splice(idx, 1);
            if (parts.length === 0) {
              parts.push({ id: newId('part'), name: '新课程模块 1', hours: 4, deadline: '' });
            }
            syncCurrentPlan();
            renderParts();
          }
        });
      });
    }

    byId('add-part-btn').addEventListener('click', () => {
      const partId = newId('part');
      parts.push({ id: partId, name: `新课程模块 ${parts.length + 1}`, hours: 4, deadline: '' });
      syncCurrentPlan();
      renderParts();
    });

    partsList.addEventListener('input', (e) => {
      const idx = parseInt(e.target.dataset.index);
      if (isNaN(idx) || idx < 0 || idx >= parts.length) return;
      if (e.target.classList.contains('part-name')) parts[idx].name = e.target.value;
      if (e.target.classList.contains('part-hours')) parts[idx].hours = parseFloat(e.target.value) || 0;
      if (e.target.classList.contains('part-deadline')) parts[idx].deadline = e.target.value;
      syncCurrentPlan();
      if (e.target.classList.contains('part-hours')) renderParts();
    });

    [startDateInput, endDateInput, dailyHoursInput, bufferRateInput].forEach(el => {
      el.addEventListener('input', () => {
        save('planner_start', startDateInput.value);
        save('planner_end', endDateInput.value);
        save('planner_daily', parseFloat(dailyHoursInput.value));
        save('planner_buffer', parseInt(bufferRateInput.value));
        updateRangeLabels();
      });
    });

    quoteThemeSelect.addEventListener('change', () => {
      quoteTheme = quoteThemeSelect.value;
      save('planner_quote_theme', quoteTheme);
      if (scheduleData) regenerateQuotes();
    });

    quoteDisplaySelect.addEventListener('change', () => {
      quoteDisplay = quoteDisplaySelect.value;
      save('planner_quote_display', quoteDisplay);
      if (scheduleData) renderResult();
    });

    document.querySelectorAll('.rest-day').forEach(cb => {
      cb.addEventListener('change', () => {
        const vals = Array.from(document.querySelectorAll('.rest-day:checked')).map(c => parseInt(c.value));
        save('planner_rest', vals);
      });
    });

    function getRestDays() {
      return Array.from(document.querySelectorAll('.rest-day:checked')).map(c => parseInt(c.value));
    }

    function pickQuote(seed) {
      if (quoteDisplay === 'none') return null;
      let pool = quoteTheme === 'all' ? quotes : quotes.filter(q => q.theme === quoteTheme);
      if (pool.length === 0) pool = quotes;
      const hash = seed.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
      return pool[hash % pool.length];
    }

    function getQuoteSeed(date, index) {
      return `${date}-${index}`;
    }

    function getDynastyByAuthor(author) {
      const map = {
        '李白': '唐', '杜甫': '唐', '白居易': '唐', '王维': '唐', '李商隐': '唐', '杜牧': '唐', '韩愈': '唐', '柳宗元': '唐',
        '王之涣': '唐', '王勃': '唐', '刘禹锡': '唐', '孟浩然': '唐', '高适': '唐', '岑参': '唐', '颜真卿': '唐',
        '苏轼': '宋', '王安石': '宋', '陆游': '宋', '辛弃疾': '宋', '李清照': '宋', '朱熹': '宋', '欧阳修': '宋',
        '范仲淹': '宋', '秦观': '宋', '柳永': '宋', '岳飞': '宋', '文天祥': '宋', '杨万里': '宋', '苏洵': '宋',
        '陶渊明': '东晋', '谢灵运': '南朝', '曹操': '三国', '诸葛亮': '三国', '曹植': '三国',
        '屈原': '战国', '荀子': '战国', '孟子': '战国', '庄子': '战国', '墨子': '战国', '韩非': '战国',
        '孔子': '春秋', '老子': '先秦', '管子': '先秦', '佚名': '古',
        '郑燮': '清', '蒲松龄': '清', '纳兰性德': '清', '龚自珍': '清',
        '元好问': '金', '马致远': '元', '关汉卿': '元'
      };
      return map[author] || '古';
    }

    function mapCategoryToTheme(category) {
      // 远程获取的古诗文名句统一归入“励志名言”
      return '励志名言';
    }

    function isDuplicateQuote(text) {
      return quotes.some(q => q.text.trim() === text.trim());
    }

    // 带超时的 fetch 辅助函数
    function fetchWithTimeout(url, options = {}, timeoutMs = 5000) {
      const controller = new AbortController();
      const id = setTimeout(() => controller.abort(), timeoutMs);
      return fetch(url, { ...options, signal: controller.signal })
        .finally(() => clearTimeout(id));
    }

    async function fetchRemoteQuote() {
      const maxAttempts = 3;
      for (let i = 0; i < maxAttempts; i++) {
        try {
          const res = await fetchWithTimeout('https://v1.jinrishici.com/all.json', { cache: 'no-store' }, 5000);
          if (!res.ok) continue;
          const data = await res.json();
          if (!data || !data.content) continue;
          if (isDuplicateQuote(data.content)) continue;
          const quote = {
            text: data.content,
            source: data.origin ? `《${data.origin}》` : '古诗文',
            author: data.author || '佚名',
            dynasty: getDynastyByAuthor(data.author),
            theme: mapCategoryToTheme(data.category)
          };
          quotes.push(quote);
          save('planner_quotes', quotes);
          return quote;
        } catch (e) {
          console.warn('远程名言获取失败：', e);
        }
      }
      return null;
    }


    function regenerateQuotes() {
      if (!scheduleData) return;
      let index = 0;
      scheduleData.forEach(day => {
        if (!day.rest) {
          day.quote = pickQuote(getQuoteSeed(day.date, index));
          index++;
        }
      });
      syncCurrentPlan();
      renderResult();
    }

    function generatePlan() {
      const start = startDateInput.value;
      const end = endDateInput.value;
      const dailyHours = parseFloat(dailyHoursInput.value);
      const bufferRate = parseInt(bufferRateInput.value) / 100;
      const restDays = getRestDays();

      if (!start || !end || diffDays(start, end) <= 0) {
        alert('请设置合理的开始日期和截止日期');
        return;
      }

      const totalCourseHours = parts.reduce((s, p) => s + (parseFloat(p.hours) || 0), 0);
      const totalNeeded = totalCourseHours * (1 + bufferRate);
      const plan = [];
      let currentDate = start;
      let partIndex = 0;
      let remainingPartHours = parts[0] ? (parseFloat(parts[0].hours) || 0) : 0;
      let assignedHours = 0;
      let quoteIndex = 0;

      const partDeadlines = parts.map(p => p.deadline || end);

      while (assignedHours < totalNeeded - 0.01) {
        if (diffDays(currentDate, end) > 0) break;
        const d = parseLocalDate(currentDate);
        const isRest = restDays.includes(d.getDay());
        if (isRest) {
          plan.push({ date: currentDate, rest: true });
          currentDate = addDays(currentDate, 1);
          continue;
        }

        const available = Math.min(dailyHours, totalNeeded - assignedHours);
        let dayHours = 0;
        const dayTasks = [];

        while (dayHours < available - 0.01 && partIndex < parts.length) {
          const part = parts[partIndex];
          const partDeadline = partDeadlines[partIndex];
          const daysToDeadline = Math.max(0, diffDays(currentDate, partDeadline));
          const remainingDays = Math.max(1, daysToDeadline);
          const needToday = Math.min(available - dayHours, remainingPartHours, (remainingPartHours / remainingDays) * 1.5);
          const slot = Math.min(available - dayHours, Math.max(0.5, needToday), remainingPartHours);
          if (slot <= 0.01) break;
          dayTasks.push({
            id: `${newId('task')}_${dayTasks.length}`,
            name: part.name,
            hours: slot,
            partId: part.id,
            expanded: true,
            children: []
          });
          dayHours += slot;
          remainingPartHours -= slot;
          assignedHours += slot;
          if (remainingPartHours <= 0.01) {
            partIndex++;
            if (partIndex < parts.length) remainingPartHours = parseFloat(parts[partIndex].hours) || 0;
          }
        }

        if (dayHours > 0) {
          plan.push({ date: currentDate, tasks: dayTasks, hours: dayHours, rest: false, quote: pickQuote(getQuoteSeed(currentDate, quoteIndex)) });
          quoteIndex++;
        }
        currentDate = addDays(currentDate, 1);
      }

      scheduleData = plan;
      completedDays = [];
      syncCurrentPlan();
      renderResult();
    }

    function renderResult() {
      if (!scheduleData) return;
      resultCard.classList.remove('hidden');
      if (overviewPlaceholder) overviewPlaceholder.classList.add('hidden');
      if (dailyCard) dailyCard.classList.remove('hidden');
      if (dailyPlaceholder) dailyPlaceholder.classList.add('hidden');

      const end = endDateInput.value;
      const remainingDays = Math.max(0, diffDays(today, end));
      const totalStudyHours = scheduleData.reduce((s, d) => s + calcDayHours(d), 0);
      const doneHours = scheduleData
        .filter(d => completedDays.includes(d.date))
        .reduce((s, d) => s + calcDayHours(d), 0);
      const progress = totalStudyHours > 0 ? (doneHours / totalStudyHours * 100) : 0;

      const expectedByToday = scheduleData
        .filter(d => !d.rest && diffDays(d.date, today) <= 0)
        .reduce((s, d) => s + calcDayHours(d), 0);
      let status = 'ok', statusText = '正常推进', statusMsg = '按计划进行中';
      if (doneHours < expectedByToday * 0.8) {
        status = 'danger'; statusText = '进度落后'; statusMsg = '需要加把劲补上进度';
      } else if (doneHours >= expectedByToday * 1.05) {
        status = 'ok'; statusText = '进度超前'; statusMsg = '状态很好，保持节奏';
      }

      statsEl.innerHTML = `
        <div class="stat"><div class="stat-value">${remainingDays}</div><div class="stat-label">距截止日期还有几天</div></div>
        <div class="stat"><div class="stat-value">${totalStudyHours.toFixed(1)}h</div><div class="stat-label">计划学习总时长</div></div>
        <div class="stat"><div class="stat-value">${doneHours.toFixed(1)}h</div><div class="stat-label">已完成时长</div></div>
        <div class="stat ${status}"><div class="stat-value">${statusText}</div><div class="stat-label">${statusMsg}</div></div>
      `;
      progressFill.style.width = `${progress.toFixed(1)}%`;

      renderMilestones();
      renderSchedule();
    }

    function renderMilestones() {
      if (!scheduleData) return;
      milestonesEl.innerHTML = '';
      parts.forEach(part => {
        if (!part.deadline) return;
        const lastDay = scheduleData
          .filter(d => !d.rest && d.tasks && d.tasks.some(t => hasPartInTree(t, part.id)))
          .pop();
        const actualEnd = lastDay ? lastDay.date : '未排入计划';
        const isDone = lastDay && completedDays.includes(lastDay.date);
        const daysLeft = Math.max(0, diffDays(today, part.deadline));
        let mStatus = 'ok', mText = `预计 ${actualEnd} 完成`;
        if (!isDone && actualEnd !== '未排入计划' && diffDays(part.deadline, actualEnd) < 0) {
          mStatus = 'danger'; mText = `预计延期至 ${actualEnd}`;
        } else if (!isDone && daysLeft <= 3 && daysLeft > 0) {
          mStatus = 'warn'; mText = `还剩 ${daysLeft} 天`;
        } else if (isDone) {
          mStatus = 'ok'; mText = '已完成';
        }

        const div = document.createElement('div');
        div.className = 'milestone';
        div.innerHTML = `
          <span><strong>${part.name}</strong> · 截止 ${part.deadline}</span>
          <span class="milestone-status ${mStatus}">${mText}</span>
        `;
        milestonesEl.appendChild(div);
      });
      if (milestonesEl.innerHTML === '') {
        milestonesEl.innerHTML = '<div class="note">尚未设置 Part 截止日期。可在上方为每个 Part 单独设置 deadline。</div>';
      }
    }

    function calcTaskHours(task) {
      if (!task.children || task.children.length === 0) return parseFloat(task.hours) || 0;
      return task.children.reduce((sum, child) => sum + calcTaskHours(child), 0);
    }

    function getPartNameById(partId) {
      const part = parts.find(p => p.id === partId);
      return part ? part.name : '';
    }

    function buildTaskTreeHTML(tasks, level = 0) {
      const partOptions = parts.map(p => `<option value="${p.id}">${escapeHtml(p.name)}</option>`).join('');
      let html = '<div class="task-tree">';
      tasks.forEach((task, index) => {
        const hasChildren = task.children && task.children.length > 0;
        const toggleIcon = hasChildren ? (task.expanded ? '▼' : '▶') : '';
        const toggleClass = hasChildren ? 'tree-toggle' : 'tree-toggle empty';
        html += `
          <div class="tree-node" data-task-id="${task.id}" data-level="${level}">
            <div class="tree-node-row">
              <span class="${toggleClass}">${toggleIcon}</span>
              <input type="text" class="task-name" value="${escapeHtml(task.name || '')}" placeholder="任务名称">
              <input type="number" class="task-hours" value="${hasChildren ? calcTaskHours(task).toFixed(1) : parseFloat(task.hours).toFixed(1)}" min="0.1" step="0.1" placeholder="小时" ${hasChildren ? 'readonly' : ''} title="${hasChildren ? '有子任务时，时长由子任务汇总' : ''}">
              <select class="task-part">
                <option value="">自定义</option>
                ${partOptions}
              </select>
              <div class="tree-actions">
                <button class="btn btn-secondary btn-sm add-child-task" title="添加子任务">➕子</button>
                <button class="btn btn-secondary btn-sm add-sibling-task" title="添加同级任务">➕同</button>
                <button class="btn btn-danger btn-sm remove-task" title="删除">🗑</button>
              </div>
            </div>
            <div class="tree-children ${task.expanded ? '' : 'collapsed'}" data-parent-id="${task.id}">
              ${hasChildren ? buildTaskTreeHTML(task.children, level + 1) : ''}
            </div>
          </div>
        `;
      });
      html += '</div>';
      return html;
    }

    function collectTasksFromDOM(container) {
      const rootTasks = [];
      const rootNodes = container.querySelectorAll(':scope > .task-tree > .tree-node');
      rootNodes.forEach(node => {
        const task = collectNodeData(node);
        if (task) rootTasks.push(task);
      });
      return rootTasks;
    }

    function collectNodeData(node) {
      const name = node.querySelector(':scope > .tree-node-row .task-name').value.trim();
      const hoursInput = node.querySelector(':scope > .tree-node-row .task-hours');
      const partId = node.querySelector(':scope > .tree-node-row .task-part').value;
      const childrenContainer = node.querySelector(':scope > .tree-children');
      const children = [];
      if (childrenContainer) {
        childrenContainer.querySelectorAll(':scope > .tree-node').forEach(childNode => {
          const child = collectNodeData(childNode);
          if (child) children.push(child);
        });
      }
      const hasChildren = children.length > 0;
      const hours = hasChildren ? children.reduce((s, c) => s + c.hours, 0) : (parseFloat(hoursInput.value) || 0);
      if (!name) return null;
      return {
        id: node.dataset.taskId || `${newId('task')}`,
        name,
        hours,
        partId,
        expanded: !childrenContainer || !childrenContainer.classList.contains('collapsed'),
        children
      };
    }

    function calcDayHours(day) {
      if (!day.tasks) return 0;
      return day.tasks.reduce((sum, task) => sum + calcTaskHours(task), 0);
    }

    function renderTaskSummary(tasks, level = 0) {
      if (!tasks || tasks.length === 0) return '';
      let html = '<div class="task-summary">';
      tasks.forEach((task, index) => {
        const hasChildren = task.children && task.children.length > 0;
        const branch = level > 0 ? '<span class="branch-line">└ </span>' : '';
        html += `
          <div class="task-summary-item" style="padding-left: ${level * 12}px;">
            ${branch}<span>${escapeHtml(task.name)} ${calcTaskHours(task).toFixed(1)}h</span>
          </div>
        `;
        if (hasChildren) {
          html += renderTaskSummary(task.children, level + 1);
        }
      });
      html += '</div>';
      return html;
    }

    function hasPartInTree(task, partId) {
      if (task.partId === partId) return true;
      if (task.children) {
        for (const child of task.children) {
          if (hasPartInTree(child, partId)) return true;
        }
      }
      return false;
    }

    function buildEditPanelHTML(date) {
      const day = scheduleData.find(d => d.date === date);
      const tasks = day ? (day.tasks || []) : [];
      return `
        <div class="day-edit-panel" data-date="${date}">
          <div style="font-size: 14px; color: #636e72; margin-bottom: 10px;">
            拆分今日任务（可无限添加子任务，像思维导图一样展开编辑）
          </div>
          ${tasks.length ? buildTaskTreeHTML(tasks) : '<div class="task-tree" id="empty-task-tree"></div>'}
          <div style="margin-top: 8px;">
            <button class="btn btn-secondary btn-sm add-root-task">➕ 添加顶层任务</button>
          </div>
          <div class="panel-actions">
            <button class="btn btn-secondary btn-sm collapse-edit">收起</button>
            <button class="btn btn-sm save-edit">保存</button>
          </div>
        </div>
      `;
    }

    function renderSchedule() {
      scheduleEl.innerHTML = '';
      scheduleData.forEach(day => {
        const isDone = completedDays.includes(day.date);
        const isPast = diffDays(day.date, today) < 0;
        const isExpanded = expandedEditDate === day.date;
        const row = document.createElement('div');
        row.className = `day ${day.rest ? 'rest' : ''} ${isDone ? 'done' : ''} ${(!isDone && isPast && !day.rest) ? 'overdue' : ''}`;
        row.dataset.date = day.date;

        if (day.rest) {
          row.innerHTML = `
            <div class="day-header">
              <input type="checkbox" class="day-check" disabled>
              <div class="day-info"><span class="day-date">${formatDate(day.date)}</span><span class="day-task">🌴 休息日</span></div>
              <div></div>
              <div class="day-hours">—</div>
            </div>
          `;
        } else {
          const taskSummary = renderTaskSummary(day.tasks || []);
          const quoteHtml = (quoteDisplay !== 'none' && day.quote) ? `
            <div class="day-quote">
              <div class="quote-text">“${escapeHtml(day.quote.text)}”</div>
              <div class="quote-source">—— ${day.quote.author ? escapeHtml(day.quote.author) + ' · ' : ''}${day.quote.dynasty ? '【' + escapeHtml(day.quote.dynasty) + '】' : ''}${escapeHtml(day.quote.source)}</div>
            </div>
          ` : '';
          const quoteActions = (quoteDisplay !== 'none') ? `
            <div class="quote-actions">
              <button class="btn btn-secondary btn-sm reroll-quote" data-date="${day.date}">🎲 换一句</button>
            </div>
          ` : '';
          row.innerHTML = `
            <div class="day-header">
              <input type="checkbox" class="day-check" data-date="${day.date}" ${isDone ? 'checked' : ''}>
              <div class="day-info"><span class="day-date">${formatDate(day.date)}</span><span class="day-task">${taskSummary || '自定义任务'}</span></div>
              <div></div>
              <div class="day-hours">${calcDayHours(day).toFixed(1)}h</div>
            </div>
            ${quoteHtml}
            ${quoteActions}
            <div class="day-actions">
              <button class="btn btn-secondary btn-sm toggle-edit" data-date="${day.date}">${isExpanded ? '✅ 完成编辑' : '✏️ 拆分/编辑'}</button>
            </div>
            ${isExpanded ? buildEditPanelHTML(day.date) : ''}
          `;
        }
        scheduleEl.appendChild(row);
      });

      scheduleEl.querySelectorAll('.day-check').forEach(cb => {
        cb.addEventListener('change', () => {
          const date = cb.dataset.date;
          if (cb.checked) {
            if (!completedDays.includes(date)) completedDays.push(date);
          } else {
            completedDays = completedDays.filter(d => d !== date);
          }
          syncCurrentPlan();
          renderResult();
        });
      });

      scheduleEl.querySelectorAll('.toggle-edit').forEach(btn => {
        btn.addEventListener('click', () => {
          const date = btn.dataset.date;
          expandedEditDate = expandedEditDate === date ? null : date;
          save('planner_expanded_edit', expandedEditDate);
          renderResult();
        });
      });

      scheduleEl.querySelectorAll('.collapse-edit').forEach(btn => {
        btn.addEventListener('click', () => {
          expandedEditDate = null;
          save('planner_expanded_edit', null);
          renderResult();
        });
      });

      scheduleEl.querySelectorAll('.add-root-task').forEach(btn => {
        btn.addEventListener('click', () => {
          const panel = btn.closest('.day-edit-panel');
          let treeContainer = panel.querySelector('.task-tree');
          if (!treeContainer) {
            treeContainer = document.createElement('div');
            treeContainer.className = 'task-tree';
            panel.insertBefore(treeContainer, btn.parentElement);
          }
          const node = createTaskNode(0);
          bindTreeNodeEvents(node);
          treeContainer.appendChild(node);
        });
      });

      scheduleEl.querySelectorAll('.save-edit').forEach(btn => {
        btn.addEventListener('click', () => {
          const panel = btn.closest('.day-edit-panel');
          const date = panel.dataset.date;
          const newTasks = collectTasksFromDOM(panel);
          const day = scheduleData.find(d => d.date === date);
          if (day) {
            day.tasks = newTasks;
            day.hours = calcDayHours(day);
          }
          syncCurrentPlan();
          expandedEditDate = null;
          save('planner_expanded_edit', null);
          renderResult();
        });
      });

      scheduleEl.querySelectorAll('.day-edit-panel').forEach(panel => {
        panel.querySelectorAll('.task-part').forEach(select => {
          const node = select.closest('.tree-node');
          if (node) {
            const taskId = node.dataset.taskId;
            const day = scheduleData.find(d => d.date === panel.dataset.date);
            const task = day ? findTaskById(day.tasks, taskId) : null;
            if (task && task.partId) select.value = task.partId;
          }
        });
      });

      scheduleEl.querySelectorAll('.reroll-quote').forEach(btn => {
        btn.addEventListener('click', async () => {
          const date = btn.dataset.date;
          const day = scheduleData.find(d => d.date === date);
          if (!day || day.rest) return;
          const originalText = btn.textContent;
          btn.textContent = '⏳ 获取中…';
          btn.disabled = true;
          let newQuote = await fetchRemoteQuote();
          if (!newQuote) {
            // 远程获取失败时回退到本地库
            const seed = `${date}-${Date.now()}`;
            newQuote = pickQuote(seed);
            let guard = 0;
            while (day.quote && newQuote && newQuote.text === day.quote.text && guard < 20) {
              newQuote = pickQuote(`${seed}-${guard}`);
              guard++;
            }
            if (!newQuote) {
              alert('网络不可用，已切换为本地名言库。');
              btn.textContent = originalText;
              btn.disabled = false;
              return;
            }
          }
          day.quote = newQuote;
          syncCurrentPlan();
          renderResult();
          btn.textContent = originalText;
          btn.disabled = false;
        });
      });

      scheduleEl.querySelectorAll('.day-edit-panel .tree-node').forEach(node => {
        bindTreeNodeEvents(node);
      });
    }


    function findTaskById(tasks, id) {
      if (!tasks) return null;
      for (const task of tasks) {
        if (task.id === id) return task;
        if (task.children) {
          const found = findTaskById(task.children, id);
          if (found) return found;
        }
      }
      return null;
    }

    function createTaskNode(level = 0) {
      const partOptions = parts.map(p => `<option value="${p.id}">${escapeHtml(p.name)}</option>`).join('');
      const node = document.createElement('div');
      node.className = 'tree-node';
      node.dataset.taskId = `${newId('task')}`;
      node.dataset.level = level;
      node.innerHTML = `
        <div class="tree-node-row">
          <span class="tree-toggle empty"></span>
          <input type="text" class="task-name" placeholder="任务名称">
          <input type="number" class="task-hours" value="1" min="0.1" step="0.1" placeholder="小时">
          <select class="task-part">
            <option value="">自定义</option>
            ${partOptions}
          </select>
          <div class="tree-actions">
            <button class="btn btn-secondary btn-sm add-child-task" title="添加子任务">➕子</button>
            <button class="btn btn-secondary btn-sm add-sibling-task" title="添加同级任务">➕同</button>
            <button class="btn btn-danger btn-sm remove-task" title="删除">🗑</button>
          </div>
        </div>
        <div class="tree-children" data-parent-id="${node.dataset.taskId}"></div>
      `;
      return node;
    }

    function bindTreeNodeEvents(node) {
      node.querySelector('.remove-task').addEventListener('click', () => {
        if (confirm('确定删除这个任务及其所有子任务吗？')) node.remove();
      });
      node.querySelector('.add-child-task').addEventListener('click', () => {
        let childrenContainer = node.querySelector(':scope > .tree-children');
        if (!childrenContainer) {
          childrenContainer = document.createElement('div');
          childrenContainer.className = 'tree-children';
          node.appendChild(childrenContainer);
        }
        const level = parseInt(node.dataset.level || 0) + 1;
        const childNode = createTaskNode(level);
        bindTreeNodeEvents(childNode);
        childrenContainer.appendChild(childNode);
        childrenContainer.classList.remove('collapsed');
        const toggle = node.querySelector(':scope > .tree-node-row .tree-toggle');
        if (toggle) {
          toggle.classList.remove('empty');
          toggle.textContent = '▼';
        }
      });
      node.querySelector('.add-sibling-task').addEventListener('click', () => {
        const parentContainer = node.parentElement.closest('.tree-children') || node.parentElement.closest('.task-tree');
        if (!parentContainer) return;
        const level = parseInt(node.dataset.level || 0);
        const siblingNode = createTaskNode(level);
        bindTreeNodeEvents(siblingNode);
        parentContainer.insertBefore(siblingNode, node.nextSibling);
      });
      const toggle = node.querySelector('.tree-toggle');
      if (toggle) {
        toggle.addEventListener('click', () => {
          if (toggle.classList.contains('empty')) return;
          const children = node.querySelector(':scope > .tree-children');
          if (children) {
            children.classList.toggle('collapsed');
            toggle.textContent = children.classList.contains('collapsed') ? '▶' : '▼';
          }
        });
      }
    }

    generateBtn.addEventListener('click', generatePlan);

    regenerateQuotesBtn.addEventListener('click', () => {
      if (!scheduleData) return;
      if (confirm('确定要重新随机分配所有名言吗？')) {
        let idx = 0;
        scheduleData.forEach(day => {
          if (!day.rest) {
            day.quote = pickQuote(getQuoteSeed(day.date, idx + Date.now()));
            idx++;
          }
        });
        syncCurrentPlan();
        renderResult();
      }
    });

    resetAllBtn.addEventListener('click', () => {
      if (confirm('确定要清空所有数据吗？包括课程、计划、打卡和设置。此操作不可恢复。')) {
        ['planner_parts', 'planner_parts_legacy', 'planner_schedule', 'planner_schedule_legacy', 'planner_completed', 'planner_completed_legacy', 'planner_start', 'planner_end', 'planner_daily', 'planner_buffer', 'planner_rest', 'planner_quote_theme', 'planner_quote_display', 'planner_expanded_edit', 'planner_panel', 'planner_main_title', 'planner_plans', 'planner_current_plan', 'planner_plans_migrated', 'planner_quotes'].forEach(k => localStorage.removeItem(k));
        location.reload();
      }
    });

    exportBtn.addEventListener('click', () => {
      const data = {
        title: 'David的效率武器12 学习计划',
        generated: new Date().toISOString(),
        settings: {
          start: startDateInput.value,
          end: endDateInput.value,
          dailyHours: parseFloat(dailyHoursInput.value),
          bufferRate: parseInt(bufferRateInput.value),
          restDays: getRestDays(),
          quoteTheme,
          quoteDisplay
        },
        parts,
        schedule: scheduleData,
        completed: completedDays
      };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `claude-code-study-plan.json`;
      a.click();
      URL.revokeObjectURL(url);
    });

    function getPlanChildren(parentId) {
      return plans.filter(p => p.parentId === parentId);
    }

    function buildPlansTreeHTML(parentId = null) {
      const children = getPlanChildren(parentId);
      if (!children.length) return '';
      let html = `<div class="plan-children ${parentId ? '' : 'root-plans'}" data-parent-id="${parentId || 'root'}">`;
      children.forEach(plan => {
        const subChildren = getPlanChildren(plan.id);
        const hasChildren = subChildren.length > 0;
        const toggleIcon = hasChildren ? (plan.expanded !== false ? '▼' : '▶') : '';
        const toggleClass = hasChildren ? 'plan-toggle' : 'plan-toggle empty';
        const isActive = plan.id === currentPlanId;
        html += `
          <div class="plan-node" data-plan-id="${plan.id}">
            <div class="plan-node-row ${isActive ? 'active' : ''}">
              <span class="${toggleClass}">${toggleIcon}</span>
              <input type="text" class="plan-name-input" value="${escapeHtml(plan.title || '计划')}" placeholder="计划名称">
              <div class="plan-actions">
                <button class="btn btn-secondary btn-sm select-plan" title="切换到此计划">✓</button>
                <button class="btn btn-secondary btn-sm add-child-plan" title="添加子计划">➕子</button>
                <button class="btn btn-secondary btn-sm add-sibling-plan" title="添加同级计划">➕同</button>
                <button class="btn btn-danger btn-sm delete-plan" title="删除">🗑</button>
              </div>
            </div>
            <div class="plan-children ${plan.expanded !== false ? '' : 'collapsed'}" data-parent-id="${plan.id}">
              ${hasChildren ? buildPlansTreeHTML(plan.id) : ''}
            </div>
          </div>
        `;
      });
      html += '</div>';
      return html;
    }

    function renderPlansTree() {
      plansTreeEl.innerHTML = buildPlansTreeHTML();

      plansTreeEl.querySelectorAll('.plan-name-input').forEach(input => {
        input.addEventListener('input', () => {
          const node = input.closest('.plan-node');
          const plan = plans.find(p => p.id === node.dataset.planId);
          if (plan) {
            plan.title = input.value;
            save('planner_plans', plans);
            // 顶部主标题实时同步当前计划标题
            if (plan.id === currentPlanId) {
              updateMainTitle();
            }
          }
        });
      });

      plansTreeEl.querySelectorAll('.select-plan').forEach(btn => {
        btn.addEventListener('click', () => {
          const node = btn.closest('.plan-node');
          switchPlan(node.dataset.planId);
          renderPlansTree();
        });
      });

      plansTreeEl.querySelectorAll('.add-child-plan').forEach(btn => {
        btn.addEventListener('click', () => {
          const node = btn.closest('.plan-node');
          const parentId = node.dataset.planId;
          const parentPlan = plans.find(p => p.id === parentId);
          const newPlan = createPlan(parentId);
          if (parentPlan) {
            parentPlan.expanded = true;
          }
          renderPlansTree();
        });
      });

      plansTreeEl.querySelectorAll('.add-sibling-plan').forEach(btn => {
        btn.addEventListener('click', () => {
          const node = btn.closest('.plan-node');
          const currentPlanNode = plans.find(p => p.id === node.dataset.planId);
          const siblingPlan = createPlan(currentPlanNode?.parentId || null);
          if (currentPlanNode?.parentId) {
            const parent = plans.find(p => p.id === currentPlanNode.parentId);
            if (parent) parent.expanded = true;
          }
          renderPlansTree();
        });
      });

      plansTreeEl.querySelectorAll('.delete-plan').forEach(btn => {
        btn.addEventListener('click', () => {
          const node = btn.closest('.plan-node');
          const planId = node.dataset.planId;
          const plan = plans.find(p => p.id === planId);
          if (confirm(`确定删除计划「${plan?.title || '未命名'}」及其所有子计划吗？`)) {
            deletePlanAndChildren(planId);
            if (plans.length === 0) {
              plans.push({
                id: newId('plan'),
                title: 'Claude Code 暑假学习计划',
                active: true,
                parts: JSON.parse(JSON.stringify(defaultParts)),
                schedule: null,
                completedDays: []
              });
            }
            if (!plans.find(p => p.id === currentPlanId)) {
              currentPlanId = plans[0].id;
              currentPlan = plans[0];
              parts = currentPlan.parts;
              scheduleData = currentPlan.schedule;
              completedDays = currentPlan.completedDays;
              save('planner_current_plan', currentPlanId);
            }
            save('planner_plans', plans);
            renderPlansTree();
            renderParts();
            if (scheduleData) renderResult();
          }
        });
      });

      plansTreeEl.querySelectorAll('.plan-toggle').forEach(toggle => {
        toggle.addEventListener('click', () => {
          if (toggle.classList.contains('empty')) return;
          const node = toggle.closest('.plan-node');
          const plan = plans.find(p => p.id === node.dataset.planId);
          const childrenContainer = node.querySelector(':scope > .plan-children');
          if (childrenContainer) {
            childrenContainer.classList.toggle('collapsed');
            if (plan) {
              plan.expanded = !childrenContainer.classList.contains('collapsed');
              save('planner_plans', plans);
            }
          }
        });
      });
    }

    function deletePlanAndChildren(planId) {
      const children = plans.filter(p => p.parentId === planId).map(p => p.id);
      children.forEach(deletePlanAndChildren);
      plans = plans.filter(p => p.id !== planId && p.parentId !== planId);
    }

    addPlanBtn.addEventListener('click', () => {
      createPlan(null);
      renderPlansTree();
    });

    /* 倒计时器 */
    const timerHoursInput = byId('timer-hours');
    const timerMinutesInput = byId('timer-minutes');
    const timerSecondsInput = byId('timer-seconds');
    const wheelHours = byId('wheel-hours');
    const wheelMinutes = byId('wheel-minutes');
    const wheelSeconds = byId('wheel-seconds');
    const displayHours = byId('display-hours');
    const displayMinutes = byId('display-minutes');
    const displaySeconds = byId('display-seconds');
    const timerStartBtn = byId('timer-start');
    const timerPauseBtn = byId('timer-pause');
    const timerResetBtn = byId('timer-reset');
    const timerStateEl = byId('timer-state');

    let timerTotalSeconds = 0;
    let timerRemainingSeconds = 0;
    let timerRunning = false;
    let hoursRotation = 0;
    let minutesRotation = 0;
    let secondsRotation = 0;
    let timerWorker = null;
    let timerStartTime = 0;      // 实际开始时间戳（ms）
    let timerPausedDuration = 0; // 累计暂停时长（ms）

    function pad(n) {
      return String(n).padStart(2, '0');
    }

    function updateTimerInputs() {
      timerHoursInput.value = parseInt(timerHoursInput.value) || 0;
      timerMinutesInput.value = parseInt(timerMinutesInput.value) || 0;
      timerSecondsInput.value = parseInt(timerSecondsInput.value) || 0;
    }

    function updateTimerDisplay(animate = true) {
      const h = Math.floor(timerRemainingSeconds / 3600);
      const m = Math.floor((timerRemainingSeconds % 3600) / 60);
      const s = timerRemainingSeconds % 60;
      displayHours.textContent = pad(h);
      displayMinutes.textContent = pad(m);
      displaySeconds.textContent = pad(s);

      if (animate) {
        wheelHours.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)';
        wheelMinutes.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)';
        wheelSeconds.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)';
        // 时/分/秒滚轮：对应单位减 1 时完整旋转 360°
        wheelHours.style.transform = `rotateX(${hoursRotation}deg)`;
        wheelMinutes.style.transform = `rotateX(${minutesRotation}deg)`;
        wheelSeconds.style.transform = `rotateX(${secondsRotation}deg)`;
      } else {
        wheelHours.style.transition = 'none';
        wheelMinutes.style.transition = 'none';
        wheelSeconds.style.transition = 'none';
        wheelHours.style.transform = 'rotateX(0deg)';
        wheelMinutes.style.transform = 'rotateX(0deg)';
        wheelSeconds.style.transform = 'rotateX(0deg)';
      }
    }

    // 后台计时器 Web Worker：后台标签页中 Worker 的定时器不会被节流
    function createTimerWorker() {
      const workerScript = `
        let intervalId = null;
        let lastTick = 0;
        self.onmessage = function(e) {
          const { command } = e.data;
          if (command === 'start') {
            if (intervalId) clearInterval(intervalId);
            lastTick = Date.now();
            intervalId = setInterval(() => {
              const now = Date.now();
              const elapsed = Math.floor((now - lastTick) / 1000);
              if (elapsed >= 1) {
                lastTick = now;
                self.postMessage({ command: 'tick' });
              }
            }, 200);
          } else if (command === 'stop') {
            if (intervalId) { clearInterval(intervalId); intervalId = null; }
          }
        };
      `;
      const blob = new Blob([workerScript], { type: 'application/javascript' });
      return new Worker(URL.createObjectURL(blob));
    }

    function applyTick() {
      if (!timerRunning || timerRemainingSeconds <= 0) return;
      const oldM = Math.floor((timerRemainingSeconds % 3600) / 60);
      const oldH = Math.floor(timerRemainingSeconds / 3600);
      timerRemainingSeconds--;
      const newM = Math.floor((timerRemainingSeconds % 3600) / 60);
      const newH = Math.floor(timerRemainingSeconds / 3600);
      secondsRotation += 360;
      if (newM !== oldM) minutesRotation += 360;
      if (newH !== oldH) hoursRotation += 360;
      updateTimerDisplay(true);
      if (timerRemainingSeconds <= 0) {
        stopTimerWorker();
        timerRunning = false;
        timerStateEl.textContent = '专注完成！';
        timerInputs.classList.remove('hidden');
      }
    }

    function startTimerWorker() {
      if (!timerWorker) timerWorker = createTimerWorker();
      timerWorker.onmessage = (e) => {
        if (e.data.command === 'tick') applyTick();
      };
      timerWorker.postMessage({ command: 'start' });
    }

    function stopTimerWorker() {
      if (timerWorker) timerWorker.postMessage({ command: 'stop' });
    }

    // 页面重新可见时，根据实际经过时间修正剩余秒数
    document.addEventListener('visibilitychange', () => {
      if (!timerRunning) return;
      if (document.hidden) return;
      const elapsedSec = Math.floor((Date.now() - timerStartTime - timerPausedDuration) / 1000);
      const expectedRemaining = Math.max(0, timerTotalSeconds - elapsedSec);
      if (expectedRemaining !== timerRemainingSeconds) {
        // 修正显示：按差值补转相应的圈数
        const diff = timerRemainingSeconds - expectedRemaining;
        if (diff > 0) {
          secondsRotation += diff * 360;
          const oldM = Math.floor((timerRemainingSeconds % 3600) / 60);
          const oldH = Math.floor(timerRemainingSeconds / 3600);
          timerRemainingSeconds = expectedRemaining;
          const newM = Math.floor((timerRemainingSeconds % 3600) / 60);
          const newH = Math.floor(timerRemainingSeconds / 3600);
          if (newM !== oldM) minutesRotation += 360 * (oldM - newM);
          if (newH !== oldH) hoursRotation += 360 * (oldH - newH);
        }
        updateTimerDisplay(true);
        if (timerRemainingSeconds <= 0) {
          stopTimerWorker();
          timerRunning = false;
          timerStateEl.textContent = '专注完成！';
          timerInputs.classList.remove('hidden');
        }
      }
    });

    function startTimer() {
      if (timerRunning) return;
      if (timerRemainingSeconds === 0) {
        updateTimerInputs();
        const h = parseInt(timerHoursInput.value) || 0;
        const m = parseInt(timerMinutesInput.value) || 0;
        const s = parseInt(timerSecondsInput.value) || 0;
        timerTotalSeconds = h * 3600 + m * 60 + s;
        if (timerTotalSeconds <= 0) {
          alert('请设置大于 0 的时间');
          return;
        }
        hoursRotation = 0;
        minutesRotation = 0;
        secondsRotation = 0;
        timerRemainingSeconds = timerTotalSeconds;
      }
      timerRunning = true;
      timerStartTime = Date.now();
      timerPausedDuration = 0;
      timerStateEl.textContent = '专注中…';
      timerInputs.classList.add('hidden');
      updateTimerDisplay(true);
      startTimerWorker();
      // 在 Android WebView 中请求 WakeLock，防止后台 CPU 被系统休眠导致计时失准
      if (typeof AndroidBridge !== 'undefined' && AndroidBridge.requestWakeLock) {
        try { AndroidBridge.requestWakeLock(); } catch (e) {}
      }
    }

    function pauseTimer() {
      if (!timerRunning) return;
      stopTimerWorker();
      timerRunning = false;
      timerPausedDuration += Date.now() - timerStartTime - timerPausedDuration;
      timerStateEl.textContent = '已暂停';
      // 暂停时释放 WakeLock
      if (typeof AndroidBridge !== 'undefined' && AndroidBridge.releaseWakeLock) {
        try { AndroidBridge.releaseWakeLock(); } catch (e) {}
      }
    }

    function resetTimer() {
      stopTimerWorker();
      timerRunning = false;
      timerRemainingSeconds = 0;
      timerTotalSeconds = 0;
      hoursRotation = 0;
      minutesRotation = 0;
      secondsRotation = 0;
      timerPausedDuration = 0;
      timerHoursInput.value = 0;
      timerMinutesInput.value = 25;
      timerSecondsInput.value = 0;
      timerInputs.classList.remove('hidden');
      updateTimerDisplay(false);
      displayHours.textContent = '00';
      displayMinutes.textContent = '25';
      displaySeconds.textContent = '00';
      timerStateEl.textContent = '准备专注';
      // 重置时释放 WakeLock
      if (typeof AndroidBridge !== 'undefined' && AndroidBridge.releaseWakeLock) {
        try { AndroidBridge.releaseWakeLock(); } catch (e) {}
      }
    }

    [timerHoursInput, timerMinutesInput, timerSecondsInput].forEach(input => {
      input.addEventListener('input', () => {
        updateTimerInputs();
        const h = parseInt(timerHoursInput.value) || 0;
        const m = parseInt(timerMinutesInput.value) || 0;
        const s = parseInt(timerSecondsInput.value) || 0;
        displayHours.textContent = pad(h);
        displayMinutes.textContent = pad(m);
        displaySeconds.textContent = pad(s);
        // 非计时状态下编辑时不播放动画
        updateTimerDisplay(false);
      });
    });

    timerStartBtn.addEventListener('click', startTimer);
    timerPauseBtn.addEventListener('click', pauseTimer);
    timerResetBtn.addEventListener('click', resetTimer);

    renderPlansTree();
    renderParts();
    if (scheduleData) renderResult();
  
    // ========== 新用户引导层 ==========
    const ONBOARDING_TOTAL = 7;

    function initOnboarding() {
      const overlay = byId('onboarding-overlay');
      const slides = byId('onboarding-slides');
      const dots = byId('onboarding-dots');
      const prevBtn = byId('onboarding-prev');
      const nextBtn = byId('onboarding-next');
      const skipBtn = byId('onboarding-skip-btn');
      const titleEl = byId('onboarding-step-title');
      const dontShow = byId('onboarding-dont-show');
      const replayBtn = byId('show-onboarding-btn');

      if (!overlay || !slides || !dots || !prevBtn || !nextBtn || !skipBtn || !titleEl) {
        console.warn('引导层 DOM 元素缺失，跳过初始化');
        return;
      }

      let current = 0;

      function renderDots() {
        dots.innerHTML = '';
        for (let i = 0; i < ONBOARDING_TOTAL; i++) {
          const dot = document.createElement('span');
          dot.className = 'onboarding-dot' + (i === current ? ' active' : '');
          dot.addEventListener('click', () => goTo(i));
          dots.appendChild(dot);
        }
      }

      function updateUI() {
        slides.style.transform = `translateX(-${current * 100}%)`;
        slides.setAttribute('data-current', current);
        titleEl.textContent = `步骤 ${current + 1} / ${ONBOARDING_TOTAL}`;
        prevBtn.disabled = current === 0;
        nextBtn.textContent = current === ONBOARDING_TOTAL - 1 ? '开始使用' : '下一步';
        renderDots();
      }

      function goTo(index) {
        if (index < 0 || index >= ONBOARDING_TOTAL) return;
        current = index;
        updateUI();
      }

      function close() {
        overlay.classList.remove('active');
        if (dontShow && dontShow.checked) save('planner_onboarding_seen', true);
      }

      function open() {
        current = 0;
        if (dontShow) dontShow.checked = false;
        updateUI();
        overlay.classList.add('active');
      }

      prevBtn.addEventListener('click', () => goTo(current - 1));
      nextBtn.addEventListener('click', () => {
        if (current < ONBOARDING_TOTAL - 1) goTo(current + 1); else close();
      });
      skipBtn.addEventListener('click', close);
      if (replayBtn) replayBtn.addEventListener('click', open);

      window.showOnboarding = open;

      if (!load('planner_onboarding_seen', false)) open();
    }

    initOnboarding();

    // ========== 一键初始化工具 ==========
    function initToolReset() {
      const btn = byId('init-tool-btn');
      if (!btn) return;
      btn.addEventListener('click', () => {
        const msg = '初始化将删除所有计划、课程、任务、打卡记录和设置，恢复为首次打开时的默认状态。\n\n此操作不可恢复，确定要继续吗？';
        if (!confirm(msg)) return;
        if (!confirm('请再次确认：你真的要清空所有数据并重新开始吗？')) return;
        [
          'planner_parts', 'planner_parts_legacy', 'planner_schedule', 'planner_schedule_legacy',
          'planner_completed', 'planner_completed_legacy', 'planner_start', 'planner_end',
          'planner_daily', 'planner_buffer', 'planner_rest', 'planner_quote_theme',
          'planner_quote_display', 'planner_expanded_edit', 'planner_panel', 'planner_main_title',
          'planner_plans', 'planner_current_plan', 'planner_plans_migrated', 'planner_quotes',
          'planner_onboarding_seen'
        ].forEach(k => localStorage.removeItem(k));
        location.reload();
      });
    }

    initToolReset();
  