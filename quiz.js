(function () {
  const PASS = 0.85;
  const STORE = "article-quiz-scores";
  const KEYS = ["A", "B", "C", "D"];
  const quizzes = window.ARTICLE_QUIZZES || {};

  function loadAll() {
    try {
      return JSON.parse(localStorage.getItem(STORE)) || {};
    } catch (error) {
      return {};
    }
  }

  function saveAll(all) {
    localStorage.setItem(STORE, JSON.stringify(all));
  }

  function quizPath(href) {
    try {
      const url = new URL(href, location.origin);
      if (url.origin !== location.origin) return null;
      let path = url.pathname;
      if (path.endsWith("/index.html")) path = path.slice(0, -"/index.html".length);
      if (!path.endsWith("/")) path += "/";
      return path;
    } catch (error) {
      return null;
    }
  }

  // Sends a GA4 event. gtag only exists after the visitor accepts analytics
  // (see loadAnalytics in main.js), so without consent this does nothing.
  function track(name, params) {
    if (typeof window.gtag !== "function") return;
    window.gtag("event", name, params);
  }

  function percent(correct, total) {
    return Math.round((correct / total) * 100);
  }

  function didPass(correct, total) {
    return correct / total >= PASS;
  }

  function scoreLine(result) {
    const pct = percent(result.correct, result.total);
    const count = result.correct + " of " + result.total + ", " + pct + "%";
    if (result.passed) return "Passed. " + count + ".";
    return "Not passed. " + count + ". Passing is 85%, which is 9 of 10.";
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function decorateLinks() {
    document.querySelectorAll(".quiz-badge").forEach((badge) => badge.remove());
    const scores = loadAll();
    const links = document.querySelectorAll(
      "a.article-card, .series-parts a, .roadmap a, .article-card-head .project-title a"
    );
    links.forEach((link) => {
      const path = quizPath(link.getAttribute("href"));
      const result = path && scores[path];
      if (!result) return;
      const badge = el(
        "span",
        "quiz-badge" + (result.passed ? " is-pass" : " is-fail"),
        result.passed
          ? "Passed · " + percent(result.correct, result.total) + "%"
          : percent(result.correct, result.total) + "%"
      );
      link.appendChild(badge);
    });
  }

  function placeStatus(result) {
    const existing = document.querySelector("[data-quiz-status]");
    if (!result) {
      if (existing) existing.remove();
      return;
    }
    const status = existing || el("p", "quiz-status");
    status.className = "quiz-status " + (result.passed ? "is-pass" : "is-fail");
    status.dataset.quizStatus = "";
    status.textContent = scoreLine(result);
    if (!existing) {
      const anchor = document.querySelector(".article-dek") || document.querySelector(".article-title");
      if (anchor) anchor.insertAdjacentElement("afterend", status);
    }
  }

  function render(section, path, questions, saved) {
    let picks = questions.map(() => null);
    let step = "welcome";
    let index = 0;
    let timer = 0;
    let token = 0;
    let finished = null;

    section.hidden = false;
    section.replaceChildren();

    const base = { quiz_id: path, question_count: questions.length };

    if ("IntersectionObserver" in window) {
      const seen = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        seen.disconnect();
        track("quiz_view", Object.assign({ quiz_state: saved ? "completed" : "new" }, base));
      }, { threshold: 0.5 });
      seen.observe(section);
    }

    function startQuiz() {
      track("quiz_start", base);
      showQuestion(0, true);
    }

    const shell = el("div", "quiz-shell");
    const bar = el("div", "quiz-bar");
    bar.setAttribute("role", "progressbar");
    bar.setAttribute("aria-valuemin", "0");
    bar.setAttribute("aria-valuemax", String(questions.length));
    bar.setAttribute("aria-label", "Questions answered");
    const fill = document.createElement("i");
    bar.appendChild(fill);
    const stage = el("div", "quiz-stage");
    const live = el("p", "quiz-live");
    live.setAttribute("aria-live", "polite");
    shell.append(bar, stage, live);
    section.appendChild(shell);

    function setProgress(done) {
      const value = Math.max(0, Math.min(questions.length, done));
      bar.setAttribute("aria-valuenow", String(value));
      fill.style.width = (value / questions.length) * 100 + "%";
    }

    function focusHeading() {
      const heading = stage.querySelector(".quiz-question, .quiz-score-word");
      if (!heading) return;
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }

    function showWelcome() {
      step = "welcome";
      window.clearTimeout(timer);
      setProgress(0);
      stage.replaceChildren();
      const title = el("h2", "quiz-question", "Test your knowledge");
      title.id = "quiz-title";
      const lead = el("p", "quiz-lead", "Passing is 9 of 10.");
      const actions = el("div", "quiz-nav");
      const start = el("button", "quiz-go", "Start");
      start.type = "button";
      start.addEventListener("click", () => startQuiz());
      const hint = el("span", "quiz-hint", "press Enter");
      actions.append(start, hint);
      stage.append(el("p", "quiz-kicker", "Check"), title, lead, actions);
      live.textContent = "";
    }

    function showQuestion(nextIndex, shouldFocus) {
      step = "question";
      index = nextIndex;
      window.clearTimeout(timer);
      setProgress(index);
      stage.replaceChildren();

      const title = el("h2", "quiz-question", questions[index].q);
      title.id = "quiz-title";
      const group = el("div", "quiz-options");
      group.setAttribute("role", "radiogroup");
      group.setAttribute("aria-labelledby", "quiz-title");

      questions[index].choices.forEach((choice, choiceIndex) => {
        const option = el("button", "quiz-option");
        option.type = "button";
        option.setAttribute("role", "radio");
        option.setAttribute("aria-checked", picks[index] === choiceIndex ? "true" : "false");
        if (picks[index] === choiceIndex) option.classList.add("is-selected");
        const key = el("span", "quiz-key", KEYS[choiceIndex]);
        key.setAttribute("aria-hidden", "true");
        option.append(key, el("span", "quiz-option-text", choice));
        option.addEventListener("click", () => choose(choiceIndex));
        group.appendChild(option);
      });

      const actions = el("div", "quiz-nav");
      if (index > 0) {
        const back = el("button", "quiz-back", "Back");
        back.type = "button";
        back.addEventListener("click", () => {
          token += 1;
          showQuestion(index - 1, true);
        });
        actions.appendChild(back);
      }
      const ok = el("button", "quiz-go", index === questions.length - 1 ? "See score" : "OK");
      ok.type = "button";
      ok.disabled = picks[index] === null;
      ok.addEventListener("click", () => confirm());
      const hint = el("span", "quiz-hint", "A B C D, or Enter");
      actions.append(ok, hint, restartButton());

      const count = el("p", "quiz-count", index + 1 + " of " + questions.length);
      stage.append(count, title, group, actions);
      live.textContent = "Question " + (index + 1) + " of " + questions.length + ". " + questions[index].q;
      if (shouldFocus) focusHeading();
    }

    function choose(choiceIndex) {
      picks[index] = choiceIndex;
      stage.querySelectorAll(".quiz-option").forEach((option, optionIndex) => {
        const selected = optionIndex === choiceIndex;
        option.classList.toggle("is-selected", selected);
        option.setAttribute("aria-checked", selected ? "true" : "false");
      });
      const ok = stage.querySelector(".quiz-go");
      if (ok) ok.disabled = false;
      const my = ++token;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (my !== token || step !== "question") return;
        confirm();
      }, 420);
    }

    function confirm() {
      if (step !== "question") return;
      token += 1;
      window.clearTimeout(timer);
      if (picks[index] === null) {
        const hint = stage.querySelector(".quiz-hint");
        if (hint) hint.textContent = "Choose one";
        const first = stage.querySelector(".quiz-option");
        if (first) first.focus();
        return;
      }
      track("quiz_answer", Object.assign({
        question_number: index + 1,
        answer: KEYS[picks[index]],
        correct: picks[index] === questions[index].answer
      }, base));
      if (index === questions.length - 1) finish();
      else showQuestion(index + 1, true);
    }

    function finish() {
      const correct = picks.filter((pick, pickIndex) => pick === questions[pickIndex].answer).length;
      finished = {
        correct: correct,
        total: questions.length,
        passed: didPass(correct, questions.length),
        picks: picks.slice()
      };
      const all = loadAll();
      all[path] = finished;
      saveAll(all);
      track("quiz_complete", Object.assign({
        correct_count: correct,
        score_percent: percent(correct, questions.length),
        passed: finished.passed
      }, base));
      placeStatus(finished);
      decorateLinks();
      showScore(true);
    }

    function restartButton() {
      const button = el("button", "quiz-back quiz-restart", "Restart");
      button.type = "button";
      button.addEventListener("click", () => {
        track("quiz_restart", Object.assign({ from_step: step, question_number: index + 1 }, base));
        token += 1;
        window.clearTimeout(timer);
        const all = loadAll();
        delete all[path];
        saveAll(all);
        picks = questions.map(() => null);
        finished = null;
        placeStatus(null);
        decorateLinks();
        showWelcome();
        focusHeading();
      });
      return button;
    }

    function showScore(shouldFocus) {
      step = "score";
      window.clearTimeout(timer);
      setProgress(questions.length);
      stage.replaceChildren();
      const result = finished;
      const title = el("h2", "quiz-score-word", result.passed ? "Passed" : "Not passed");
      title.id = "quiz-title";
      const number = el("p", "quiz-score-num", percent(result.correct, result.total) + "%");
      const detail = el(
        "p",
        "quiz-lead",
        result.correct + " of " + result.total + ". Passing is 9 of 10."
      );

      stage.append(el("p", "quiz-kicker", "Check"), number, title, detail);

      const misses = questions
        .map((question, questionIndex) => ({ question: question, pick: result.picks[questionIndex], questionIndex: questionIndex }))
        .filter((item) => item.pick !== item.question.answer);

      if (misses.length) {
        const list = el("ul", "quiz-misses");
        const heading = el("h3", "quiz-miss-heading", "The page says");
        misses.forEach((item) => {
          const row = el("li", "quiz-miss");
          row.append(
            el("p", "quiz-miss-q", item.questionIndex + 1 + ". " + item.question.q),
            el("p", "quiz-miss-a", item.question.choices[item.question.answer])
          );
          list.appendChild(row);
        });
        stage.append(heading, list);
      }

      stage.appendChild(restartButton());
      live.textContent = scoreLine(result);
      if (shouldFocus) focusHeading();
    }

    section.addEventListener("keydown", (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const onButton = event.target.closest && event.target.closest("button");
      if (step === "welcome" && event.key === "Enter") {
        if (onButton) return;
        event.preventDefault();
        startQuiz();
        return;
      }
      if (step !== "question") return;
      const letter = "abcd".indexOf(event.key.toLowerCase());
      const numeral = "1234".indexOf(event.key);
      const choice = letter >= 0 ? letter : numeral;
      if (choice >= 0 && choice < questions[index].choices.length) {
        event.preventDefault();
        choose(choice);
        return;
      }
      if (event.key === "Enter") {
        if (onButton && event.target.closest(".quiz-back, .quiz-restart")) return;
        event.preventDefault();
        confirm();
      }
    });

    if (saved && Array.isArray(saved.picks) && saved.picks.length === questions.length) {
      picks = saved.picks.slice();
      finished = saved;
      showScore(false);
      placeStatus(saved);
    } else {
      showWelcome();
    }
  }

  const path = quizPath(location.href);
  const section = document.querySelector("[data-quiz]");
  const questions = path && quizzes[path];
  if (section && questions) {
    render(section, path, questions, loadAll()[path]);
  } else if (path && loadAll()[path]) {
    placeStatus(loadAll()[path]);
  }
  decorateLinks();
})();
