import { Header } from '../../components/Header.js';
import { Hero } from '../../components/Hero.js';
import { About } from '../../components/About.js';
import { Classes } from '../../components/Classes.js';
import { Subjects } from '../../components/Subjects.js';
import { Maths } from '../../components/Maths.js';
import { SeniorBoards } from '../../components/SeniorBoards.js';
import { Guide } from '../../components/Guide.js';
import { Faq } from '../../components/Faq.js';
import { Contact } from '../../components/Contact.js';
import { Footer } from '../../components/Footer.js';

const COMPONENT_REGISTRY = [
  ['mount-header', Header],
  ['mount-hero', Hero],
  ['mount-about', About],
  ['mount-classes', Classes],
  ['mount-subjects', Subjects],
  ['mount-maths', Maths],
  ['mount-senior-boards', SeniorBoards],
  ['mount-guide', Guide],
  ['mount-faq', Faq],
  ['mount-contact', Contact],
  ['mount-footer', Footer]
];

export function mountAllComponents() {
  for (const [mountId, renderComponent] of COMPONENT_REGISTRY) {
    const el = document.getElementById(mountId);
    if (el) el.innerHTML = renderComponent();
  }
}
