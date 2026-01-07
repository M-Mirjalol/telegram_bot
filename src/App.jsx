import { useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {

  const [name, setName] = useState("")
  const [surname, setSurname] = useState("")
  const [phone, setPhone] = useState("")

  const SendMessage = (e) => {
    e.preventDefault()

    const token = "8150114143:AAEH-IyzUxJMJ48vh-BaFEVac0csskHz8cQ"
    const chat_id = 8434538880

    const url = `https://api.telegram.org/bot${token}/sendMessage`
    const text = `Ism: ${name}\nFamilya: ${surname}\nTelefon: ${phone}`

    axios.post(url, {
      chat_id,
      text
    }).then(() => {
      alert("Ro'yxatdan o'tdingiz. Tez orada aloqaga chiqamiz")
      setName("")
      setSurname("")
      setPhone("")
    }).catch(() => {
      console.log("Nimadir xato")
    })
  }

  return (
    <form onSubmit={SendMessage}>
      <label>Ismingizni kiriting</label><br />
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Ism kiriting..."
      /><br />

      <label>Familyangizni kiriting</label><br />
      <input
        type="text"
        value={surname}
        onChange={(e) => setSurname(e.target.value)}
        placeholder="Familyangiz..."
      /><br />

      <label>Telefon raqamingizni kiriting</label><br />
      <input
        type="text"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="+998xxxxxxxxx"
      /><br />

      <button type="submit">Ro'yxatdan o'tish</button>
    </form>
  )
}

export default App
