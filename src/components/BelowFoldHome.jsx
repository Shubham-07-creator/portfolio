import React from 'react';
import Projects from './Projects';
import EngineeringNotes from './EngineeringNotes';
import About from './About';
import Skills from './Skills';
import Experience from './Experience';
import Education from './Education';
import Contact from './Contact';

export default function BelowFoldHome() {
  return (
    <>
      <Projects />
      <EngineeringNotes />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Contact />
    </>
  );
}
