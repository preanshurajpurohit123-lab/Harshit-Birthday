export interface ChatMessage {
  id: number;
  sender: 'partner' | 'boyfriend';
  text: string;
  delay: number; // Delay in ms before showing this bubble after the previous one
  showTyping?: boolean; // Show typing indicator before sending
  typingDuration?: number; // Duration of typing indicator in ms
}

export const birthdayContent = {
  boyfriendName: "Harshit", // Default name based on folder, easily replaceable
  birthDate: "[BIRTHDAY_DATE]", // Placeholder as requested
  relationshipDate: "[RELATIONSHIP_DATE]", // Placeholder as requested
  age: 18,
  countdownStartAge: 17,

  music: {
    songUrl: "/audio/birthday.mp3",
    buttonPlayText: "Play our song 🎵",
    buttonPauseText: "Pause song ⏸️",
  },

  intro: {
    title: "NOW SHOWING",
    subtitle: "A little story about someone very special...",
    ticketTitle: "ADMIT ONE",
    ticketSubtitle: "Private Screening",
    ticketLabel: "Press to enter the story",
    buttonText: "ENTER THE PREMIERE"
  },

  countdown: {
    subtitle: "Counting down to your special day...",
    revealSubtitle: "Another year of you.",
    revealMain: "Happy Birthday, Love ❤️",
  },

  celebration: {
    title: "Happy Birthday!",
    subtitle: "Another year of you, another chapter of memories for us. Today is all about celebrating the person who became one of the most beautiful parts of my life.",
    floatingMessages: [
      "Happy 18th! 🎂",
      "You make the world better 🌟",
      "Our favorite human ❤️",
      "Officially an adult! ✨",
      "Keep shining! 💫"
    ]
  },

  polaroids: {
    title: "A Wall of Memories",
    subtitle: "Click on any photo to take a closer look into your chapters.",
    handwrittenNotes: [
      "Do you remember this day?",
      "This one always makes me smile.",
      "Okay, this photo is ridiculously cute.",
      "Somehow, this became one of my favorite memories.",
      "One of my favorite versions of you."
    ]
  },

  story: {
    sections: [
      {
        text: "Somewhere between all the ordinary days, you became something extraordinary to me.",
        bgColor: "bg-burgundy-950"
      },
      {
        text: "I don't think you realize how many little moments of yours I remember and hold dear.",
        bgColor: "bg-black"
      },
      {
        text: "Long before I became a part of your story, you were already building an amazing path.",
        bgColor: "bg-burgundy-900"
      }
    ]
  },

  scrapbook: {
    title: "The Digital Scrapbook",
    subtitle: "Flipping through the pages of us...",
    pages: [
      {
        pageNumber: 1,
        title: "Once Upon a Time...",
        text: "The story starts here. A little boy with big dreams, a bright smile, and a heart full of wonder. You were surrounded by love, growing up step by step.",
        category: "boyfriendChildhood"
      },
      {
        pageNumber: 2,
        title: "Then Life Happened...",
        text: "Growing, learning, and becoming the stylish, adventurous person you are today. Facing challenges and building memories along the way.",
        category: "boyfriendGrowingUp"
      },
      {
        pageNumber: 3,
        title: "And Then Somehow...",
        text: "Our paths crossed, and my favorite chapter began. The ordinary days suddenly felt like a movie, full of laughter and sweet, quiet moments.",
        category: "myMemories"
      },
      {
        pageNumber: 4,
        title: "Us.",
        text: "I think this is my favorite kind of love — the kind where we don’t need to say anything, we can just hold each other and everything feels okay. Being in your arms feels like home, like I’m exactly where I’m supposed to be. I love how safe, comfortable, and completely myself I can be with you. In moments like this, I don’t need anything else, just you and this feeling of being close to you.",
        category: "ourMemories"
      },
      {
        pageNumber: 5,
        title: "My Favorite Chapter",
        text: "To many more birthdays, many more laughs, and a lifetime of shared dreams. You are my home, my favorite person, and my greatest adventure.",
        category: "special" // Fullscreen couple memory transition
      },
      {
        pageNumber: 6,
        title: "Just You & Me ❤️",
        text: "Look at us… so happy, so comfortable, and so completely ourselves with each other. 🥹❤️ I love how we can find happiness in the simplest moments, just by being together. No matter how ordinary the moment is, with you it somehow becomes my favorite memory. I hope we always stay this happy, this close, and this silly together. 🫶🏻",
        category: "sweetMoments"
      }
    ]
  },

  chatExperience: {
    contactName: "My Love ❤️",
    statusText: "online",
    messages: [
      {
        id: 1,
        sender: "partner",
        text: "Happy Birthday, love ❤️",
        delay: 1000,
        showTyping: true,
        typingDuration: 1200
      },
      {
        id: 2,
        sender: "partner",
        text: "I just want you to know how much you mean to me.",
        delay: 2000,
        showTyping: true,
        typingDuration: 1500
      },
      {
        id: 3,
        sender: "partner",
        text: "Thank you for all the little moments, the smiles, and the comfort you bring.",
        delay: 2500,
        showTyping: true,
        typingDuration: 1800
      },
      {
        id: 4,
        sender: "partner",
        text: "I hope this year gives you everything you deserve and more.",
        delay: 2000,
        showTyping: true,
        typingDuration: 1200
      },
      {
        id: 5,
        sender: "partner",
        text: "And I hope I get to be there for many, many more of your birthdays.",
        delay: 2500,
        showTyping: true,
        typingDuration: 1600
      },
      {
        id: 6,
        sender: "partner",
        text: "Happy Birthday, my favorite person ❤️",
        delay: 2000,
        showTyping: true,
        typingDuration: 1000
      }
    ] as ChatMessage[]
  },

  ending: {
    title: "Happy Birthday, Harshit ❤️",
    subtitle: "Welcome to 18. The world just got a little brighter.",
    line3: "and hopefully many more memories for us.",
    signoff: "— with all my heart"
  }
};
