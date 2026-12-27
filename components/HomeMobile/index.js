import React from 'react'
import HomeTopMobile from './HomeTopMobile'
import HorizontalMarquee from './HorizontalMarquee'
import SelectedWorks from './SelectedWorks'
import AboutSectionMobile from './AboutSectionMobile'
import StackBenefits from './StackBenefits'
import ContactMe from './ContactMe'
import Career from '@components/Career/Career'
import SideQuests from '@components/SideQuests/SideQuests'

const index = () => {
  const marqueeText = `Swarnajit's  Portfolio ${new Date().getFullYear()}`;
  
  return (
    <div className='w-full  font-montreal block lg:hidden h-screen'>
      <HomeTopMobile />
      <HorizontalMarquee {...{marqueeText}} />
      <SelectedWorks/>
      <HorizontalMarquee marqueeText={"Know more about me  Know more about me"} />
      <AboutSectionMobile />
      <HorizontalMarquee marqueeText={"Transfer history  Transfer history"} />
      <Career />
      <HorizontalMarquee marqueeText={"Stack & Benefits  Stack & Benefits "} />
      <StackBenefits />
      <HorizontalMarquee marqueeText={"Side quests  Side quests"} />
      <div id="play-mobile" className="px-5"><SideQuests /></div>
      <ContactMe />
    </div>
  )
}

export default index