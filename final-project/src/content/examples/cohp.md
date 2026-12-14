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

The Cambodian Oral History Project (COHP) is a digital humanities project to "capture the fading stories of the 'lost generation' of Cambodia," specifically those who came of age during the Pol Pot era. I joined the project in 2022 as lead translation coordinator and since then the project has seen significant growth in several areas.

## Recent Acceleration

![Debra Roderick, Dr. Dana Bourgerie and Thomas Barrett after interviewing Yoeuth Yem at her home in Lowell, Massachusetts](../../assets/cohp/cohp-team-and-yeouth-yem.jpg)
*After Interviewing Yoeuth Yem in Lowell, Massachusetts*

Beginning in 2022, the project saw a renewed emphasis in both collecting interviews and making them accessible for the public. This has come in two forms: first, in accelerating efforts to capture stories of people in Cambodia, and also in heritage communities across the United States, of which I was able to travel to conduct interviews. Second, this came in form of enhanced translation initiatives. In 2023, we hired an official translation team which allowed us to produce 100+ high quality interviews from original audio and transcription to English, which can be found on our webiste.

## Building an ASR Model

Until 2025, one of the primary bottlenecks our work faced dealt with a lack of transcription for interviews that we wanted to translate. With a huge volume of transciption-less interviews, we simply couldn't feasibly hand-transcribe all of these interviews.

However, in 2025 we were approached by an old friend, Ammon Shurtz (then a PhD candidate in BYU Computer Science) approached us about the creation of an ASR model given that recent forced alignment techniques had just been developed by BYU. From there, we were able to scrape several hundred interviews and their audio / transcript pairs and train a model that could effectively produce transcripts of new audio. In November 2026 the model drafted transcripts of more than 5,000 interviews in 24 hours. These techniques are being showcased at the IEEE SLT Conference in Polermo, Italy this week, and our story wasmjust recently covered by BYU News and KSL.

## How It Fits

This particular project touches on two aspects of digital humanities I wanted to highlight here: Digital Archiving and Language Analysis. To the former point, this project seeks to collect the genealogies and life stories of thousands of Cambodians, many of which are illiterate and aging, thus we run the risk of losing their stories by not conducting these interviews. Making these stories available not only allows us to capture these stories for archival, but also allows others around the globe to read these stories and conduct research that may interest in them. 

To the latter point, our development of a capable model (the only model around with such a high hit rate) goes to show the technical power that can be derived from a corpus as prolific as COHP's, allowing others to be able to use our open-source model to transcribe Khmer text from audio in a way previously unheard of. That's the power of the humanities in digital form: not only can this data be recorded, but it can be used for future good.