import "./UserData_Form.css"

export default function UserData_Form({ user }) {
   return (
   <div className="UserData_Form">
      <div className="UserData_container">
         <div className="UserPhoto">
            <img src={user.avatar} alt="Аватар"/>
         </div>
         <div className="UserContacts">
            <p>Контактные <br />данные</p>
            <div>
               <p>Телефон:</p>
               <p>{user.phone}</p>
            </div>
            <div>
               <p>Почта:</p>
               <p>{user.email}</p>
            </div>
         </div>
      </div>
      <div className="UserData">
         <div className="FIO">
            <p>ФИО:</p>
            <p>{user.FIO}</p>
         </div>
         <div className="Profession">
            <p>Должность:</p>
            <p>{user.proffesion}</p>
         </div>
         <div className="Otdel">
            <div><p>Отдел:</p></div>
            <div><p>{user.otdel}</p></div>
         </div>
         <div className="Stage">
            <div><p>Стаж:</p></div>
            <div><p>{user.stage} года</p></div>
         </div>
      </div>
   </div>
   )
}