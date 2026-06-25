import { avatar1, avatar2, picture1, picture2 } from "../Index.js"
import { articleText } from "./ArticlesText.js"
import { Users } from "../Users/UserList.js"

const articles = [
   {
      id: 1,
      avatar: avatar2,
      user: "Мараков Владимир",
      profession: "Маркетолог",
      articleCreateDate: "2024-10-27T09:15:00.000Z",
      sphere: "Маркетинг",
      headerText: "Работа с “подрывной технологией” на примере Hewlett-Packard: выделение инновационного подразделения в самостоятельную организацию",
      descriptionText: "Начиная с середины 1980х годов HP строила большой и успешный бизнес на основе технологий лазерной печати, качество которой было несравнимо лучше, чем матричной - прежде основной технологии для персональных компьютеров, и заняла господствующее положение на рынке..",
      likes_count: 43,
      shares_count: 3,
      comments_count: 0,
      picture: picture1,
      tags: ["Маркетинг", "Инновации"],
      text: articleText[1],
   },

   {
      id: 2,
      avatar: avatar2,
      user: "Мараков Владимир",
      profession: "Маркетолог",
      articleCreateDate: "2024-10-27T09:15:00.000Z",
      sphere: "Маркетинг",
      headerText: "Как TikTok набирал свою первую аудиторию в Китае",
      descriptionText: "После успешного ребрендинга и увеличения бюджета Douyin был перепозиционирован как модное приложение для модной городской элиты. Но чтобы осуществить такой переход, команде необходимо было решить свою самую большую проблему – отсутствие качественных молодых производителей контента.",
      likes_count: 3,
      shares_count: 1,
      comments_count: 0,
      picture: picture2,
      tags: ["Маркетинг", "Продвижение"],
      text: articleText[2],
   }
]
export { articles }


