export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    question: "Do you have a storefront?",
    answer: "No. We are a cottage (in-home) bakery.",
  },
  {
    question: "Do you have ready-made goods available for pickup?",
    answer: "No. Everything we make is made to order.",
  },
  {
    question: "Can you make custom flavor combinations?",
    answer:
      "Yes! And we love to try new flavor combinations, as long as they are nut-free.",
  },
  {
    question: "Can you give me a quote based on just a picture of a cake?",
    answer:
      "Pictures are always great to send, but we also need to know the number of people you need to feed and if you’d like any specific flavors or fillings to give you accurate pricing. When requesting a quote, please send more than just a picture.",
  },
  {
    question: "Can you make a healthy smash cake for my 1-year-old?",
    answer:
      "I absolutely respect families making choices about their children’s diets. My role is to create cakes for celebrations, and while I do my best to use quality ingredients and offer reduced-sugar cakes, they are still a dessert. If avoiding processed foods is a priority for your family, choosing not to serve cake may be the best fit for you.",
  },
  {
    question: "Can you ensure that every cake is 100% allergy-free?",
    answer:
      "Everything we make is 100% peanut and tree nut free. There are no peanut or tree nut products in the house. We also offer gluten-free, egg-free, and dairy-free options. However, these allergens are regularly used in our kitchen. We thoroughly clean all surfaces and equipment before preparing orders with known allergies, but cross-contamination is a possibility.",
  },
  {
    question: "What is your pickup policy?",
    answer:
      "All orders must be picked up within one hour of the scheduled pickup time, unless other arrangements have been discussed and approved in advance. If you are running late or need to make changes to your pickup time, please contact me as soon as possible so we can coordinate. Orders that have not been picked up within 48 hours of the scheduled pickup time will be considered abandoned and may be donated or given away. No refunds will be issued for abandoned orders.",
  },
];
