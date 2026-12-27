import React from 'react'
import ScrollVelocity from './reactbits/ScrollVelocity'

const CareRibbon = () => {
  return (
    <section
      aria-label="Clinical departments and care values"
      className="bg-[#0F4C45] text-[#FBF8F3] py-4 border-y border-[#0B3934] overflow-hidden"
    >
      <ScrollVelocity
        texts={[
          'General Medicine  ✦  Cardiology  ✦  Pediatrics  ✦  Dermatology  ✦  Neurology  ✦  Gynecology  ✦  Gastroenterology',
        ]}
        velocity={48}
        damping={60}
        stiffness={320}
        numCopies={4}
        pauseOnHover={true}
        fadeEdges={true}
        className="font-editorial italic text-xl sm:text-2xl font-normal tracking-wide text-[#FBF8F3]/95 px-6"
      />
    </section>
  )
}

export default CareRibbon
