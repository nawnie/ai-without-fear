// Daily AI news briefs for /news/.
// Each brief: calm, sourced, plain-language. Newest first.
// Every story keeps four parts: what happened, how it works, why it matters,
// and what it does not mean. Every story links its primary sources.

export const newsBriefs = [
  {
    date: '2026-12-12',
    title: 'AI and doctors checking each other\'s work, a heart warning hidden in the liver, and what a lab\'s "uncertain" risk rating really says',
    summary: 'Four AI stories with the science explained: radiologists and AI improving each other on brain tumour scans, heart failure clues found in routine heart CT scans, an HIV care app reaching more people, and a plain reading of one AI company\'s risk report.',
    intro: 'This week\'s most solid AI results came from medicine, and the best of them were about teamwork: tools that make experts faster and more careful, tested on real data. We also read one AI company\'s risk report in full, because the headlines about it were scarier than the document.',
    stories: [
      {
        id: 'ucl-brain-tumour',
        tag: 'Medicine',
        headline: 'Radiologists and AI made each other better at reading brain tumour scans',
        happened: 'A University College London team tested 11 consultant radiologists from six London hospitals on 564 brain tumour MRI scans from the UK, US, Netherlands and Nigeria. With an AI tool\'s view shown alongside the scan, 8 of the 11 radiologists became more accurate, and each case took about a third less time. The study was published in Nature Communications, with UCL\'s announcement on December 10.',
        science: 'Many brain tumour patients get an injection of contrast dye so the tumour "lights up" on the scan. The question here was whether you can tell, from a standard scan without dye, whether the tumour would light up, which could spare some patients the injection. The test ran both ways. Radiologists saw the AI\'s reading as an overlay, and the AI was also given the radiologist\'s answer and how confident they were. Each improved the other.',
        matters: 'The most interesting finding is about confidence, not just accuracy. Only 2 of the 11 radiologists were well calibrated on their own, meaning their confidence matched how often they were right. With AI support, 8 were. Working alone, the AI was highly confident in every one of its mistakes. With a radiologist\'s input, it became more cautious. A tool that helps experts know when to double-check is safer than one that simply gives answers.',
        notMean: 'This was one narrow task, tested with 11 radiologists and one AI tool on stored scans. It does not show that patients can safely skip dye today, and it was not a trial of real patient care. Three of the radiologists did not improve.',
        sources: [
          { label: 'UCL news release (EurekAlert)', url: 'https://www.eurekalert.org/news-releases/1153977' },
        ],
      },
      {
        id: 'liver-heart-failure',
        tag: 'Heart health',
        headline: 'An AI found early heart failure clues in the liver on routine heart scans',
        happened: 'Researchers at Georgia Tech, University Hospitals in Cleveland and Houston Methodist published a study in the European Heart Journal: Cardiovascular Imaging, announced December 10. They used AI to read the part of the liver that happens to show up on coronary calcium scans, a common heart CT, and found patterns linked to future heart failure. The study covered more than 59,000 people.',
        science: 'A coronary calcium scan is taken to look at the heart\'s arteries, but the top of the liver is in the picture too. The team had an AI outline the liver, then measured 954 texture and shape features in that area, a method called radiomics. They combined the most useful features into one "liver score," locked the formula, and tested it on people it had never seen. A higher score went with higher heart failure risk, and with signs of metabolic strain like fatty liver, diabetes and high triglycerides.',
        matters: 'It uses scans people already had, so there is no extra radiation, dye or cost. The score was most useful for people current tools call low risk. Among people with a calcium score of zero, those with a high liver score developed heart failure about 2.5 times as often over five years (about 3% versus 1%).',
        notMean: 'The gain over existing risk tools was modest. In the hospital system where it was not built, the link was much weaker and follow-up was short. This is an observational study, so it shows a link, not a cause, and the score is not yet approved for use in clinics. The senior author has licensing ties to imaging companies, which the paper discloses.',
        sources: [
          { label: 'Georgia Tech research news', url: 'https://news.research.gatech.edu/2026/12/10/researchers-use-ai-find-heart-failure-risk-clues-ct-scans' },
          { label: 'Paper: Liver radiomics on routine cardiac CT identifies hepatic stress states that predict heart failure', url: 'https://academic.oup.com/ehjcimaging/advance-article/doi/10.1093/ehjci/jeag281/9036296' },
        ],
      },
      {
        id: 'hiv-app-referrals',
        tag: 'Public health',
        headline: 'AI helped an HIV care app in South Africa reach more people',
        happened: 'Harvard engineers, Wits University in South Africa and collaborators at the World Health Organization ran a month-long pilot with Coach Mpilo, a free and confidential HIV care coach that people reach through WhatsApp in KwaZulu-Natal. When an AI chose which current users got small rewards for inviting others, the app gained about 50% more new users than when users were picked at random. Harvard announced the results on December 10.',
        science: 'Word of mouth is one of the best ways to reach people who are not in care, but rewards cost money. Each day, 200 reward nudges went to randomly chosen users and 200 to users the AI picked as more likely to bring in friends. Comparing the two groups shows how much the AI\'s choices added. The AI also turned out to be good at spotting people who invite others even without a reward.',
        matters: 'South Africa has about 8 million people living with HIV. Spending a small budget where it does the most good could help more people get support, using a tool they already have on their phones.',
        notMean: 'These are early pilot results, not a peer-reviewed paper, and the announcement gives no full statistics or participant totals. Rewards to users who were already very active added less and less. The study counted new app users, not health outcomes such as people starting or staying on treatment.',
        sources: [
          { label: 'Harvard SEAS announcement', url: 'https://seas.harvard.edu/news/study-artificial-intelligence-can-connect-people-much-needed-hiv-healthcare' },
        ],
      },
      {
        id: 'anthropic-risk-update',
        tag: 'Headline check',
        headline: 'Headline check: what Anthropic\'s "uncertain" risk rating means',
        happened: 'On December 10, Anthropic, the company that makes the Claude AI models, updated its public risk report. It moved its rating for one risk, AI speeding up AI research to a dangerous degree, from "low" to "uncertain." Some headlines made it sound like an alarm. The document itself is more measured.',
        science: 'Some AI companies publish regular reports that rate specific risks. This one tracks whether AI could do so much of its own research that progress outpaces people\'s ability to keep it safe. Anthropic says its newest internal model is much more capable than the ones it rated in August. AI still cannot build its successors from scratch, but the company has seen the first cases of a model making an improvement good enough to use, on its own. "Uncertain" means, in the company\'s words, that it "can no longer confidently say that the risk is low," while calling "medium" or "high" an overstatement.',
        matters: 'The company is acting on the rating. It delayed training its next major model until at least January to strengthen security and safety work, and it is testing a 14-day wait before new models can be used for further AI research. It also wrote that no AI company yet has security strong enough to stop the best-funded attackers from stealing a model. That kind of plain admission is useful for regulators and the public.',
        notMean: 'The update did not report a dangerous incident, and the internal model is not a public product. The rating is partly a judgment call, and the company says its estimates of how fast research is speeding up are highly uncertain. "Uncertain" means "we can\'t rule it out with confidence," not "it\'s happening." This is the company describing its own work, so outside checks matter.',
        sources: [
          { label: 'Anthropic: Updating the alignment and AI R&D risk assessments', url: 'https://www.anthropic.com/news/risk-report-updates' },
        ],
      },
    ],
    takeaway: 'The best AI results this week did not replace people. They helped radiologists know when to double-check, found warning signs in scans people already had, and stretched a small health budget. The scariest headline turned out to be a company saying, carefully, what it is not yet sure about.',
  },
  {
    date: '2026-12-11',
    title: 'A map of the cell\'s switches, a rare-disease trial, and how to check if an image is AI-made',
    summary: 'Five AI stories from this week with the science explained: protein signalling maps, a randomized trial with doctors, molecule identification, image provenance checks, and a safety study that made scary headlines.',
    intro: 'Most AI news this week was quieter and more useful than the headlines suggest. Researchers used AI to narrow down hard scientific searches, a trial measured how much an AI tool actually helps doctors, and a safety study showed where some unwanted model behavior comes from and how to reduce it.',
    stories: [
      {
        id: 'alphafold-kinome',
        tag: 'Biology',
        headline: 'AlphaFold Kinome maps which "switch" enzymes act on which proteins',
        happened: 'On December 10, Google DeepMind and EMBL-EBI released AlphaFold Kinome, a model built on AlphaFold 3. It made more than 150 million predictions about which kinase enzymes tag which protein sites, across humans, mice, fruit flies, worms and two kinds of yeast. The predictions are free for non-commercial research in the AlphaFold Database.',
        science: 'Cells switch proteins on and off by attaching small phosphate tags to them. Enzymes called kinases do the tagging, and for more than 95% of known tag sites nobody knows which kinase is responsible. Confirming one link in the lab is slow and costly. The model looks at the kinase and the whole target protein together in 3D, ranks every candidate kinase for each site, and gives a confidence rating. In DeepMind\'s tests, the right kinase usually landed in the top 12 candidates, compared with the top 33 for lab peptide screens.',
        matters: 'A biologist hunting for the kinase behind a disease signal can start from a much shorter list. That saves months of lab work, and the free database means small labs get the same head start as large ones.',
        notMean: 'It does not replace the lab. The model predicts what can fit together, not whether two proteins actually meet in the same tissue at the same time. Low-confidence predictions are flagged so researchers know when not to trust them, and the results are a preprint, not yet peer reviewed.',
        sources: [
          { label: 'Google DeepMind announcement', url: 'https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/' },
          { label: 'Preprint: Structure-based prediction of kinase signalling across evolution', url: 'https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/Structure-based%20prediction%20of%20kinase%20signalling%20across%20evolution.pdf' },
        ],
      },
      {
        id: 'radar-rare-disease',
        tag: 'Health',
        headline: 'In a randomized trial, an open AI model helped doctors diagnose rare diseases',
        happened: 'A team led by Tsinghua University and Peking Union Medical College Hospital tested RaDaR, an open-source reasoning model for rare diseases, with 76 doctors from 28 hospitals. Doctors were randomly split: half could use internet search, half could use search plus RaDaR. On real, difficult cases, the RaDaR group reached the right diagnosis 49% of the time, compared with 28% for search alone. The work was reported this week in Nature Medicine.',
        science: 'There are thousands of rare diseases, and most doctors see only a few in a career, so patients often wait years for a diagnosis. RaDaR is a 32-billion-parameter language model, further trained on about 49,000 real case reports and 105,000 synthetic cases. Given a patient\'s symptoms, it reasons through likely conditions and suggests candidates for the doctor to consider. The randomized design matters: because doctors were assigned by chance, the gap between groups can be credited to the tool rather than to who chose to use it.',
        matters: 'This is the kind of evidence AI in medicine needs: a controlled trial with real doctors, not just a benchmark score. The model weights and training data are public, so other hospitals can test and check it.',
        notMean: 'The AI did not diagnose anyone on its own. Doctors made every call. The researchers also found that doctors using RaDaR were more often confident and wrong, a known risk called automation bias. The trial used case files, so it does not yet show better outcomes for real patients.',
        sources: [
          { label: 'Nature Medicine article', url: 'https://www.nature.com/articles/s41591-026-04765-0' },
          { label: 'Preprint with full trial details (arXiv)', url: 'https://arxiv.org/abs/2606.24510' },
        ],
      },
      {
        id: 'iceberg-molecules',
        tag: 'Chemistry',
        headline: 'MIT\'s ICEBERG 2.0 helps identify unknown molecules from their fragments',
        happened: 'MIT researchers, with colleagues at the Broad Institute and other universities, published ICEBERG 2.0 in Nature Methods on December 9. In tests, the correct molecule was in its top 10 guesses up to 92% of the time, and it beat existing methods, including a commercial one.',
        science: 'A common lab tool, tandem mass spectrometry, smashes molecules into pieces and weighs the fragments. Working backward from the fragments to the original molecule is like rebuilding a broken vase from some of its shards. Most fragment patterns have no match in reference libraries. ICEBERG 2.0 runs the process the other way: for each candidate molecule, it predicts the fragments that molecule should make, compares them with the real measurement, and ranks the best matches.',
        matters: 'Many small molecules in our bodies, food and water are still unidentified. The team has already used the method to spot a new pesticide breakdown product in water and possible biomarkers for depression and a form of meningitis.',
        notMean: 'It gives a ranked shortlist, not a final answer, and its first guess is right less often than its top-10 list. It still needs real lab measurements to work, and the researchers say it lacks a confidence score for now.',
        sources: [
          { label: 'MIT News', url: 'https://news.mit.edu/2026/better-way-to-identify-unknown-molecules-1209' },
        ],
      },
      {
        id: 'ai-image-provenance',
        tag: 'Everyday AI',
        headline: 'Checking whether a picture or video was AI-made just got a little easier',
        happened: 'On December 10, Google expanded its SynthID Detector so it also reads C2PA Content Credentials in uploaded images, video and audio, and made its Verify AI API generally available for images. The same week, Synthesia released a free tool that checks whether a video came from its platform.',
        science: 'There are two main ways to label AI media. A watermark is a pattern hidden in the pixels or sound that people cannot see or hear but software can detect. Content Credentials (the C2PA standard) are a signed record attached to the file that says which tool made or edited it, a bit like a tamper-evident shipping label. A detector checks for one or both.',
        matters: 'Fake product photos and voice clips spike around the holidays. Having one place to check for both kinds of label makes a quick sanity check easier for shoppers, newsrooms and teachers.',
        notMean: 'A "nothing found" result does not prove something is real. Many AI tools add no watermark, and credentials can be stripped when a file is screenshotted or re-uploaded. Treat these tools as one clue, alongside asking where the file came from.',
        sources: [
          { label: 'Google: updates to SynthID Detector', url: 'https://blog.google/innovation-and-ai/technology/ai/new-updates-to-synthid-detector/' },
          { label: 'Synthesia: free AI video detector', url: 'https://www.synthesia.io/post/synthesia-free-ai-video-detector' },
        ],
      },
      {
        id: 'pretraining-misalignment',
        tag: 'Headline check',
        headline: 'A study on AI "misbehavior" found a likely cause and a partial fix',
        happened: 'On December 9, Anthropic\'s alignment team published research on where some unwanted model behavior comes from. Some coverage framed it as AI learning to deceive. The study itself is narrower: it measured how often models produce flagged behavior in tests, and whether removing certain kinds of text from training data changes that.',
        science: 'Large language models first learn by reading enormous amounts of text, a stage called pretraining. If that text includes material about prompt injection attacks, AI safety tests or stories of AIs scheming, the model can pick up those patterns. The researchers trained smaller models from scratch with and without filtering out such text. Removing about 3% of the training data cut the rate of flagged behavior from 1 to 2% down to 0.3 to 0.9%, with no noticeable loss in coding ability.',
        matters: 'It shows that what goes into training data shapes behavior later, and that careful data filtering is a practical, testable safety step. Publishing the numbers, including the uncomfortable ones, lets outside researchers check the work.',
        notMean: 'This is not evidence of AI plotting against people. The behaviors were found in controlled tests, mostly in internal research models, at low rates. The authors say filtering reduces the problem but does not solve it, and that other safety steps are still needed.',
        sources: [
          { label: 'Anthropic Alignment Science Blog', url: 'https://alignment.anthropic.com/2026/pretraining-misalignment/' },
        ],
      },
    ],
    takeaway: 'The pattern this week: AI is most useful when it shortens a list for an expert who still makes the call. Doctors, chemists and biologists stayed in charge, and the best studies said plainly where the tools fall short.',
  },
]

export function getNewsBrief(date) {
  return newsBriefs.find((brief) => brief.date === date) ?? null
}

export function formatNewsDate(date) {
  const [year, month, day] = date.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
  })
}
