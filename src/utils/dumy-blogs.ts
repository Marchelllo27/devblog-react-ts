import { BlogType } from "../Blogs/page/Blogs";

const DUMMY_BLOGSITEMS: BlogType[] = [
  {
    id: "b1",
    title: "HTML",
    imageUrl: "https://grafikart.fr/uploads/attachments/2017/508-600a91df43655220452798.jpg",
    excerpt:
      "JavaScript is a scripting language that enables you to create dynamically updating content, control multimedia, animate images, and pretty much everything else.",
    date: "2021-06-10",
    slug: "html-markup-language",
  },
  {
    id: "b2",
    title: "CSS",
    imageUrl:
      "data:image/jpeg;base64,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",
    excerpt:
      "JavaScript is a scripting language that enables you to create dynamically updating content, control multimedia, animate images, and pretty much everything else.",
    date: "2021-08-14",
    slug: "css-style-sheet",
  },
  {
    id: "b3",
    title: "JavaScript",
    imageUrl:
      "data:image/png;base64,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",
    excerpt:
      "JavaScript is a scripting language that enables you to create dynamically updating content, control multimedia, animate images, and pretty much everything else.",
    date: "2022-01-27",
    slug: "javascript-programming-language",
  },
  {
    id: "b4",
    title: "TypeScript",
    imageUrl:
      "https://mlposwajeygw.i.optimole.com/C3ZG6aY.IQWs~1e938/w:816/h:816/q:94/https://www.bryntum.com/wp-content/uploads/2019/03/ts.png",
    excerpt:
      "JavaScript is a scripting language that enables you to create dynamically updating content, control multimedia, animate images, and pretty much everything else.",
    date: "2022-02-30",
    slug: "javascript-programming-language",
  },
  {
    id: "b5",
    title: "React",
    imageUrl: "https://fr.reactjs.org/logo-og.png",
    excerpt:
      "JavaScript is a scripting language that enables you to create dynamically updating content, control multimedia, animate images, and pretty much everything else.",
    date: "2022-04-02",
    slug: "react-ui-library",
  },
  {
    id: "b6",
    title: "NextJS",
    imageUrl: "https://www.rlogical.com/wp-content/uploads/2021/08/Rlogical-Blog-Images-thumbnail.png",
    excerpt:
      "JavaScript is a scripting language that enables you to create dynamically updating content, control multimedia, animate images, and pretty much everything else.",
    date: "2022-05-17",
    slug: "nextjs-framework-for-production",
  },
  {
    id: "b7",
    title: "NodeJS",
    imageUrl:
      "https://colorlib.com/cdn-cgi/image/width=1600,height=948,fit=crop,quality=80,format=auto,onerror=redirect,metadata=none/wp-content/uploads/sites/2/nodejs-frameworks.png",
    excerpt:
      "JavaScript is a scripting language that enables you to create dynamically updating content, control multimedia, animate images, and pretty much everything else.",
    date: "2022-05-22",
    slug: "nodejs-js-runtime",
  },
  {
    id: "b8",
    title: "Mongo DB",
    imageUrl: "https://aws1.discourse-cdn.com/auth0/original/3X/0/d/0d4ce340c752172f4e50c8c8194154ba0645bf3e.png",
    excerpt:
      "JavaScript is a scripting language that enables you to create dynamically updating content, control multimedia, animate images, and pretty much everything else.",
    date: "2022-06-09",
    slug: "mongodb-database",
  },
];

export default DUMMY_BLOGSITEMS;
