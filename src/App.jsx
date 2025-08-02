import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import logo from './assets/LOGO.png'
import sth from './assets/sth.png'

const App = () => {
  const { t, i18n } = useTranslation()
  const [dark, setDark] = useState(false)

  const toggleDark = () => {
    setDark(dark => !dark)
  }

  const bgColor = dark ? '#000000' : '#C4B5A5'
  const textColor = dark ? '#ffffff' : '#000000'

  return (
    <div>
      <div className='w-[1483px] mx-auto h-[831px] pr-[42px] pl-[119px] py-[60px]' style={{ backgroundColor: bgColor, color: textColor }}>
        <nav className='flex items-center h-[40px]'>
          <img src={logo} alt="Logo" />
          <ul className='flex ml-[541px] mr-[84px] gap-[88px]'>
            <li>{t("nav.home")}</li>
            <li>{t("nav.about")}</li>
            <li>{t("nav.portfolio")}</li>
          </ul>
          <div className='flex gap-[20px] items-center'>
            <select
              className='bg-white w-[100px] h-[40px] rounded-[6px] text-center text-black'
              onChange={(e) => i18n.changeLanguage(e.target.value)}
            >
              <option value="en">English</option>
              <option value="ru">Russian</option>
              <option value="uz">Uzbek</option>
            </select>
            <button
              onClick={toggleDark}
              style={{ backgroundColor: dark ? '#FA8305' : '#000000', color: '#ffffff' }}
              className='w-[131px] h-[40px] rounded-[6px]'
            >
              {dark ? 'LightMode' : 'DarkMode'}
            </button>
          </div>
        </nav>
        <div className='flex justify-between items-center mt-[60px]'>
          <div>
            <h1 className='font-bold text-3xl w-[350px] my-[78px] h-[112px]' style={{ color: textColor }}>
              {t("title")}
            </h1>
            <p className='font-medium text-base w-[406px] mb-[79px] h-[101px]' style={{ color: textColor }}>
              {t("description")}
            </p>
            <button className='w-[195px] h-[53px] bg-[#FA8305] rounded-[40px] text-base font-medium text-black'>
              {t("button")}
            </button>
          </div>
          <img src={sth} alt="Illustration" />
        </div>
      </div>
    </div>
  )
}

export default App
