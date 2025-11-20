import Header from '../components/Header'
import BasicInfo from '../components/BasicInfo'
import Education from '../components/Education'
import Career from '../components/Career'
import Achievements from '../components/Achievements'
import Skills from '../components/Skills'
import RecentNews from '../components/RecentNews'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main>
      <Header />
      <div className="container">
        <BasicInfo />
        <Education />
        <Career />
        <Achievements />
        <Skills />
        <RecentNews />
      </div>
      <Footer />
    </main>
  )
}

