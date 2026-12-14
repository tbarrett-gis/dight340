---
title: "The Cambodian Oral History Project"
kind: "Computational Linguistics & Oral Histories"
projectUrl: "https://cambodianoralhistoryproject.byu.edu/"
projectLinkText: "Visit the COHP Website"
order: 1
color: coral
place: Phnom Penh
lat: 11.5564
lng: 104.9282
cover:
  src: "../../assets/cohp/thomas-and-chea-poeuv.jpg"
  alt: "Thomas Barrett with the Venerable Tithak Silor Morha Chea Poeuv after an interview in Tacoma, Washington"
  credit: "Thomas Barrett"
pictures: wrap
picturesCredit: "Thomas Barrett"
sources:
  - title: "BYU's Cambodian Oral History Project speeds up with student-made speech recognition model, BYU News"
    url: "https://news.byu.edu/intellect/byus-cambodian-oral-history-project-speeds-up-with-student-made-speech-recognition-model"
  - title: "Building the COHP Khmer ASR Corpus, paper abstract"
    url: "https://thomasbarrettgeospatial.com/publications/cohp-asr/"
  - title: "COHP Khmer ASR models, Hugging Face"
    url: "https://huggingface.co/collections/byumatrixlab/cohp-khmer-asr"
---

## About the Project

![Debra Roderick, Dr. Dana Bourgerie and Thomas Barrett after interviewing Yoeuth Yem at her home in Lowell, Massachusetts](../../assets/cohp/cohp-team-and-yeouth-yem.jpg)
*After Interviewing Yoeuth Yem in Lowell, Massachusetts*

COHP was launched in January 2016 by Dr. Dana Bourgerie to "capture the fading stories of the 'lost generation' of Cambodia," specifically those who came of age during the Lon Nol and Pol Pot eras. The project trains youth and young adults in Cambodia to interview family members and community elders, building what has grown into one of the largest archives of Cambodian oral history in the world, alongside a parallel effort to record Cambodian-American heritage communities across the United States.

## My Role

![The Cambodian Oral History Project team in April 2025](../../assets/cohp/april-2025-cohp-team.jpg)
*The COHP Team, April 2025*

Initially, I came into the role as volunteer coordinator, overseeing the translation and production of then just a dozen rough translations by working with volunteers that were bilingual in Khmer and English. However, after refining the current corpus and then doubling the amount of produced translations, and with the kind financial support from several college departments and independent donors, we were able to hire a small team of translators. It was after this point that we saw the explosion of translated interviews, which now total over 100. It was at this point that I also took additional responsibilities overseeing database development, took the position as the lead translation coordinator, and helped to completely overhaul and create a new online website to host our data.

## Building an ASR Model

One noteworthy breakthrough (among so many!) for the project came in 2025. Throughout my time as translation coordinator, I had observed that thousands of interviews remained bottlenecked in our production pipeline, as only about two thousand of our (now) over seven thousand interviews had been transcribed and were ready to be translated. On several occasions, I had collaborated with independent groups to pursue ways we could transcribe thousands of hours of audio to text, but these were limited in scope and still resource-heavy. However, it was in 2025 that a longtime friend and then-PhD candidate in Computer Science, Ammon Shurtz, came to COHP and described new technological advances that led him to believe that the production of an ASR model was now in reach. Eager to help, my friend Erik Fosse and I dove in to help process and format thousands of existing transcripts, scrape and qualify training data, and with Ammon, run forced alignment and diarization processes to help build an Automatic Speech Recognition model trained for Khmer. The output was a high-quality model for our low-resource language, built specifically for the production of COHP's interview archive but shared openly with the world to use. Given the scope of this work, this topic became its own research paper, which was accepted into the IEEE SLT 2026 Workshop.

**Thomas, points to update:**

- The text above says "over seven thousand" interviews. BYU News (December 7, 2026) says over 8,000 recordings.
- In November 2026 the model drafted transcripts of more than 5,000 interviews in 24 hours (BYU News).
- The public corpus holds 356 hours from 640 interviews, and the best model reached a 37.54% character error rate (your abstract). What does that mean to a friend who has never heard of ASR?

## How It Fits

**Thomas, still to write:**

- How does this project fit your definition of the digital humanities?
- Where do computers help here, and where is a person still needed?
- One specific moment from an interview, a translation, or the model work.
- Why did you choose it for a friend who asks what you do for work?
