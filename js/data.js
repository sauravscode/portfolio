const DATA = {

  site: {
    name: "Saurav Sudhar",
    tagline: "Engineer · Photographer",
    socials: {
      github: "https://github.com/sauravscode",
      linkedin: "https://www.linkedin.com/in/sauravsnair/",
      instagram: "https://www.instagram.com/saurav.img/"
    }
  },

  cloudinary: {
    cloudName: "loqdzgcd"
  },

  hero: {
    image: {
      publicId: "DSC_0429",
      alt: "A car on a winding road through a highland glen beneath mountains at sunset",
      focus: "70% 50%",
      ratio: 1.895
    }
  },

  panels: [
    {
      title: "Work",
      caption: "Software and infrastructure engineer",
      href: "about/#work",
      image: { publicId: "DSC_0076", alt: "A winter fair at night: a lit ferris wheel beside a glowing funfair ride", gravity: "center" }
    },
    {
      title: "Photography",
      caption: "Landscape, architecture and light",
      href: "photography/",
      image: { publicId: "DSC_0588", alt: "A curved stone viaduct crossing a wooded highland glen" }
    },
    {
      title: "Contact",
      caption: "Say hello",
      href: "about/#contact",
      image: { publicId: "DSC_0166", alt: "A piper in full highland dress playing on a sandstone street" }
    }
  ],

  about: {
    image: { publicId: "DSC_0164", alt: "A turreted sandstone building on a city corner under a blue sky" },
    paragraphs: [
      "I'm a software and infrastructure engineer at Lancashire Teaching Hospitals, " +
      "where I help build and run a Kubernetes-based Trusted Research Environment — " +
      "the secure ground that lets researchers work with sensitive NHS data.",

      "I'm early in my career and in slightly over my head, which is where I like to " +
      "be: production clusters, multiple trusts, GitOps all the way down. Away from " +
      "the cluster I read constantly and photograph compulsively."
    ],
    now: "Software & Infrastructure Engineer, Lancashire Teaching Hospitals NHS FT"
  },

  work: {
    quote: "Any sufficiently advanced technology is indistinguishable from magic.",
    quoteAuthor: "Arthur C. Clarke",
    text:
      "At Lancashire Teaching Hospitals I help build and run karectl: a multi-trust, " +
      "GitOps-driven Kubernetes platform for NHS Trusted Research Environments. It " +
      "gives research teams a secure place to work with sensitive data, without that " +
      "data ever leaving safe hands — single sign-on, distributed storage, enforced " +
      "network policy, and delivery toward SATRE compliance.",
    terminal: {
      host: "saurav@karectl",
      lines: [
        { cmd: "whoami" },
        { out: "saurav · software & infrastructure engineer" },
        { cmd: "cat ~/work/karectl" },
        { out: "multi-trust, GitOps-driven Kubernetes for NHS Trusted Research Environments" },
        { cmd: "ls ~/after-hours" },
        { out: "red-team/    agentic AI that attacks my own clusters, so weak spots surface before anyone else finds them" },
        { out: "hackathons/  from multilingual NLP to open-source software testing" }
      ]
    }
  },

  photography: {
    photos: [
      { publicId: "DSC_0429", ratio: 1.895,  caption: "Road through the glen" },
      { publicId: "DSC_0588", ratio: 1.7976, caption: "Viaduct in the glen" },
      { publicId: "DSC_0333", ratio: 1.4321, caption: "Pillars of light" },
      { publicId: "DSC_0068", ratio: 1.7986, caption: "Underpass, after rain" },
      { publicId: "DSC_0166", ratio: 1.5576, caption: "The piper" },
      { publicId: "DSC_0164", ratio: 1.5002, caption: "Corner, late light" },
      { publicId: "DSC_0679", ratio: 1.699,  caption: "Platform, steam railway" },
      { publicId: "DSC_0076", ratio: 1.5002, caption: "Winter fair" }
    ]
  },

  books: [
    {
      title: "Verukal",
      kicker: "1966 · Novel, Malayalam",
      subtitle: "Roots",
      author: "Malayattoor Ramakrishnan",
      href: "https://en.wikipedia.org/wiki/Verukal",
      about: "Raghu goes back to his ancestral village to sell the family home and pay for a mansion in the city. Among the sisters and neighbours he grew up with, a flood of memories changes his mind.",
      themes: ["Roots", "Memory", "Family", "Home"],
      accent: "#C98A62"
    },
    {
      title: "The God of Small Things",
      kicker: "1997 · Novel, Booker Prize",
      subtitle: "",
      author: "Arundhati Roy",
      href: "https://en.wikipedia.org/wiki/The_God_of_Small_Things",
      about: "Twins Estha and Rahel grow up in Ayemenem, Kerala, in the shadow of a family tragedy, against the caste discrimination and political upheaval of the 1960s.",
      themes: ["Caste", "Childhood", "Family", "Postcolonial India"],
      accent: "#7FAE84"
    },
    {
      title: "The Ivory Throne",
      kicker: "2016 · History",
      subtitle: "Chronicles of the House of Travancore",
      author: "Manu S. Pillai",
      href: "https://en.wikipedia.org/wiki/The_Ivory_Throne",
      about: "The life of Sethu Lakshmi Bayi, regent of Travancore: a matrilineal royal court, a bitter rivalry within the family, and the end of the monarchy in independent India.",
      themes: ["Travancore", "Matriliny", "Power", "The end of a kingdom"],
      accent: "#CDAE68"
    },
    {
      title: "Phantoms in the Brain",
      kicker: "1998 · Popular science",
      subtitle: "Probing the Mysteries of the Human Mind",
      author: "V. S. Ramachandran & Sandra Blakeslee",
      href: "https://en.wikipedia.org/wiki/Phantoms_in_the_Brain",
      about: "Through patients with phantom limbs, the Capgras delusion and other disorders, a neuroscientist shows how the brain builds our sense of body, mind and self.",
      themes: ["Neuroscience", "Perception", "Consciousness", "The self"],
      accent: "#A99AD6"
    },
    {
      title: "My Life in Full",
      kicker: "2021 · Memoir",
      subtitle: "Work, Family, and Our Future",
      author: "Indra Nooyi",
      href: "https://en.wikipedia.org/wiki/Indra_Nooyi",
      about: "The former chair and CEO of PepsiCo on her path from Madras to the top of a global company, and on making work and family fit together.",
      themes: ["Leadership", "Work", "Family", "The future"],
      accent: "#79A6CE"
    }
  ]
};

window.DATA = DATA;
