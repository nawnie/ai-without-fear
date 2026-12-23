// Vibe Coding 101, guide 1: choosing a programming language.
// Every number here is taken from the linked source. Check the source before changing a figure.

export const languageGuide = {
  slug: 'choosing-a-language',
  path: '/guides/vibe-coding/choosing-a-language/',
  series: 'Vibe Coding 101',
  published: '2026-12-13',
  title: 'What language should your AI build it in?',
  summary: 'AI coding tools reach for Python first, even when another language fits better. A plain guide to which languages and stacks suit websites, phone apps, spreadsheets, games, hardware and more, and how to tell the AI before it starts.',
  intro: 'Vibe coding means building software by describing what you want and letting an AI write the code. The AI also picks the programming language, and it usually picks Python. Python is a good language, but it is not the right tool for every job. This guide shows which languages fit which kinds of projects, so you can choose before the AI starts typing.',

  why: {
    heading: 'Why the AI reaches for Python first',
    paragraphs: [
      'Researchers at King\'s College London tested eight AI models on projects where Python was not the best fit, such as fast, high-performance programs. The models still chose Python in 58% of cases, and never once chose Rust, a language built for exactly that kind of work.',
      'A larger follow-up in 2026 tested 25 models. When asked which language a project should use, the models suggested Python only about 11% of the time. When asked to just build it, they wrote it in Python about 35% of the time. Reading the models\' own reasoning, the researchers found that about 7 in 10 of those Python choices were made automatically, and about 2 in 10 because Python was easier, not because the project needed it.',
      'A likely reason is simple: Python is easy to read and appears in a huge number of tutorials and examples, so it is the habit the models learned. That habit does not match how software is built today. In the 2026 Stack Overflow survey of about 14,000 developers, JavaScript (62%), SQL (58.4%) and HTML/CSS (58.2%) were each used about as often as Python (58%). On GitHub, TypeScript passed Python in August 2025 as the language with the most monthly contributors.',
      'When you mention speed or hardware, the AI may switch to C or C++. Those languages are fast, but they leave memory handling to the programmer, which is a common source of security bugs. In June 2025 the NSA and CISA published guidance urging developers to use memory-safe languages for new software. Fast does not have to mean C anymore.',
    ],
  },

  questions: {
    heading: 'Four questions to ask before you pick',
    items: [
      { q: 'Where will it run?', a: 'In a web browser, on a phone, on your own computer, on a server, inside a spreadsheet, or on a small electronics board. This one answer settles most choices, because each place has languages it runs best.' },
      { q: 'What already exists?', a: 'If you are adding to a project, a spreadsheet, or a tool someone already uses, stay in its language. Two languages doing one job doubles what can break.' },
      { q: 'Who will fix it later?', a: 'If a friend, coworker or volunteer will keep it running, pick a language they know or can find help for.' },
      { q: 'Does it need to be fast or run on little power?', a: 'Most everyday tools do not. Games, busy servers and battery-powered gadgets often do, and that is where Python falls behind.' },
    ],
  },

  jobs: [
    {
      id: 'websites',
      job: 'A website or web page',
      fit: 'HTML, CSS and JavaScript. TypeScript as it grows.',
      why: 'Web browsers run JavaScript directly. Python cannot run in a browser without extra tools. A simple site can be plain files that free static hosts serve with no server to look after.',
      stack: 'HTML + CSS + JavaScript, or React + Vite (what this site uses), on a static host.',
      watch: 'Ask for a static site. The AI may build a Python server for a page that never needed one.',
    },
    {
      id: 'web-apps',
      job: 'A web app with logins and saved data',
      fit: 'TypeScript for the screens, plus TypeScript (Node.js) or Python for the server. SQL for the data.',
      why: 'Using one language from front to back means fewer moving parts. SQL is the standard way to store and ask questions of data.',
      stack: 'React or Next.js + Node.js + PostgreSQL, or a Python framework such as FastAPI or Django + PostgreSQL. SQLite is fine to start.',
      watch: 'Logins and personal data need real security review. Do not put passwords or API keys in the code.',
    },
    {
      id: 'phone-apps',
      job: 'A phone app',
      fit: 'Swift for iPhone. Kotlin for Android. Dart (Flutter) or TypeScript (React Native) for both from one code base.',
      why: 'Apple builds its tools around Swift. Google says Android has been Kotlin-first since 2019, and new Android projects start in Kotlin by default.',
      stack: 'Swift + SwiftUI, Kotlin + Jetpack Compose, Flutter, or React Native.',
      watch: 'Python is a poor fit for app-store apps. If you only need it on your own phone, a mobile-friendly website may be enough.',
    },
    {
      id: 'office',
      job: 'Automating spreadsheets, email and office work',
      fit: 'Google Apps Script (JavaScript) for Sheets, Docs and Gmail. Office Scripts (TypeScript) for Excel on the web. VBA for older desktop Excel files.',
      why: 'These run inside the tools you already use, with no install. If the data lives in the spreadsheet, keep the code there too.',
      stack: 'A script attached to the sheet or workbook itself.',
      watch: 'Python works for spreadsheet files on your computer, but it adds setup the built-in script tools do not need.',
    },
    {
      id: 'chores',
      job: 'Small chores on your own computer',
      fit: 'PowerShell on Windows. Bash or zsh on Mac and Linux. Python once it grows past a short script.',
      why: 'These shells come with the computer and are made for moving, renaming and backing up files. In the 2026 survey, about half of developers used Bash or a shell and about a quarter used PowerShell.',
      stack: 'One script file you can run by name.',
      watch: 'Scripts that delete or move files can do damage fast. Ask the AI for a "dry run" mode that only lists what it would do.',
    },
    {
      id: 'data',
      job: 'Data, charts and AI models',
      fit: 'Python. SQL for databases. R for statistics-heavy work.',
      why: 'This is where Python is the right default. GitHub reports Python remains dominant in AI and data science, and the best tools for tables, charts and model training are Python tools.',
      stack: 'Python + Jupyter notebooks + pandas, with PyTorch for training models.',
      watch: 'Keep private data out of tools that upload files to the cloud unless you know where it goes.',
    },
    {
      id: 'games',
      job: 'Games',
      fit: 'GDScript or C# in Godot. C# in Unity. C++ in Unreal. JavaScript for simple browser games.',
      why: 'Game engines handle graphics, sound and physics for you, and each one is built around its own languages.',
      stack: 'Godot with GDScript is a free, beginner-friendly place to start.',
      watch: 'Python (Pygame) is fine for learning, but it is rarely used to ship finished games.',
    },
    {
      id: 'hardware',
      job: 'Electronics: Arduino, Raspberry Pi and sensors',
      fit: 'The Arduino language (based on C++) for Arduino boards. Python on a full Raspberry Pi computer. MicroPython for learning on small boards; C, C++ or Rust when speed or battery life matter.',
      why: 'Tiny boards have very little memory, so lighter languages fit better. A full Raspberry Pi runs Linux, where Python is easy.',
      stack: 'Arduino IDE with C++, or MicroPython on boards such as the Raspberry Pi Pico.',
      watch: 'Check pin voltages and wiring yourself. A code mistake can damage parts, and the AI cannot see your breadboard.',
    },
    {
      id: 'desktop',
      job: 'A desktop app with windows and buttons',
      fit: 'C# with .NET for Windows. Electron (JavaScript or TypeScript) or Tauri (Rust with a web front end) for Windows, Mac and Linux.',
      why: 'These give you real windows, menus and installers that people expect from a desktop program.',
      stack: 'C# + .NET for a Windows-only tool, or a web front end wrapped in Electron or Tauri.',
      watch: 'For a quick tool only you will use, Python with a simple window toolkit can be enough.',
    },
    {
      id: 'fast-tools',
      job: 'Fast servers and command-line tools',
      fit: 'Go or Rust. C or C++ only when you must extend existing C code or a device requires it.',
      why: 'Go and Rust are fast and memory-safe, which is what the NSA and CISA guidance asks for in new software.',
      stack: 'A single Go or Rust program that compiles to one file you can copy and run.',
      watch: 'If the AI writes new C or C++ for a tool like this, ask it why, and ask for Go or Rust instead.',
    },
  ],

  prompts: {
    heading: 'How to tell the AI',
    note: 'In the 2026 study, asking the model to recommend a language first, then asking it to build in a separate message, cut its Python habit sharply. It did not remove it completely, so name the language when you know it.',
    items: [
      'Before you write any code, recommend two or three languages for this project, explain the trade-offs in plain words, and wait for me to pick.',
      'Build this as a static website using only HTML, CSS and JavaScript. No Python and no server.',
      'I use Windows and I am not a programmer. Write this as a PowerShell script, add a dry-run mode, and tell me exactly how to run it.',
      'This needs to run inside Google Sheets. Write it in Apps Script and tell me where to paste it.',
      'You chose Python. Is that the best fit for where this will run, or just the default? If something else fits better, say so.',
    ],
  },

  notMean: [
    'Python is not a bad language. For data, AI and quick scripts it is often the best choice.',
    'You do not need to learn all of these. You need to know enough to tell the AI where your project will live.',
    'The best language is often the one your project, your spreadsheet, or the person helping you already uses.',
    'The language matters less than testing, backups, and keeping passwords and keys out of your code.',
  ],

  takeaway: 'Decide where your project will live, then pick the language that lives there. Tell the AI before it starts, and ask it to explain its choice when it picks for you.',

  sources: [
    { label: 'Twist et al., A Study of LLMs\' Preferences for Libraries and Programming Languages (arXiv, 2025, revised 2026)', url: 'https://arxiv.org/abs/2503.17181' },
    { label: 'Twist et al., LangChoiceBench: Measuring and Explaining Programming-Language Choice in LLMs (arXiv, August 2026)', url: 'https://arxiv.org/abs/2608.06041' },
    { label: 'Stack Overflow Developer Survey 2026: languages', url: 'https://survey.stackoverflow.co/2026/technology/data/languages' },
    { label: 'GitHub Octoverse 2025: TypeScript reaches #1', url: 'https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/' },
    { label: 'NSA and CISA: Memory Safe Languages guidance (June 24, 2025)', url: 'https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4223298/' },
    { label: 'Android Developers: Kotlin-first', url: 'https://developer.android.com/kotlin/first' },
    { label: 'Google Apps Script overview', url: 'https://developers.google.com/apps-script/overview' },
    { label: 'Microsoft: Office Scripts fundamentals', url: 'https://learn.microsoft.com/office/dev/scripts/develop/scripting-fundamentals' },
    { label: 'Godot: scripting languages', url: 'https://docs.godotengine.org/en/stable/getting_started/step_by_step/scripting_languages.html' },
  ],
}
