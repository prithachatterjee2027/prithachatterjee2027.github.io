/* =========================================================
   TEACHING VIDEOS - YOUR VIDEO LIST
   File: videos.js

   THIS IS THE ONLY FILE YOU EDIT WHEN YOU ADD A NEW VIDEO.
   The website reads this list and builds the video cards
   automatically. You never touch index.html for videos.

   HOW TO ADD A NEW VIDEO (takes about 2 minutes)
   1. Copy your video file into the "assets" folder.
   2. Copy ONE whole block { ... }, between the curly brackets,
      and paste it right below the last block.
   3. Change the text inside the quotes.
   4. Make sure every block ends with a comma  },
   5. Save the file, then upload to GitHub (git add, commit, push).

   WHAT EACH LINE MEANS
   title        - the video title shown on the card
   description  - one or two sentences about the video
   file         - the video file, written as: assets/YourFileName.mp4
                  (spelling and capital letters must match exactly)
   date         - the date in this format: YYYY-MM-DD
                  The newest video is always shown first, automatically.
   duration     - e.g. "3 min" (optional, use "" to leave it empty)
   topic        - a small label such as "Generative AI" (optional)
   poster       - a cover picture, e.g. "assets/rag-cover.jpg" (optional)

   OPTION: A YOUTUBE VIDEO INSTEAD OF A FILE
   Replace the "file" line with:  youtube: "VIDEO_ID",
   (the VIDEO_ID is the part after v= in the YouTube link)
   ========================================================= */

var TEACHING_VIDEOS = [

  {
    title: "Introduction and RAG Concept",
    description: "A short introduction to Retrieval-Augmented Generation (RAG): what it is and why it is used with large language models.",
    file: "assets/IntroDuctionandRAGConcept.mp4",
    date: "2026-12-24",
    duration: "",
    topic: "Generative AI"
  },

  /* ---- Add your next video below this line. Example: ----
  {
    title: "Your next video title",
    description: "One or two sentences about this video.",
    file: "assets/YourNextVideo.mp4",
    date: "2026-12-25",
    duration: "3 min",
    topic: "AI Testing"
  },
  --------------------------------------------------------- */

];
