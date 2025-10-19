import React, { useState } from 'react';
import Modal from '../components/Modal';
import PeopleTemplate from '../components/PeopleTemplate';

import firstAvatar from '../assets/images/photo_2025-10-10_17-11-16.jpg';
import timothyGuinnane from '../assets/images/Timothy Guinnane.jpg';
import markMontgomeryImage from '../assets/images/Mark Montgomery.jpg';
import janSchymikImage from '../assets/images/Jan Schymik.jpg';
import johannesHaushoferImage from '../assets/images/Johannes Haushofer.jpg';
import madhavAneyImage from '../assets/images/Madhav Aney.jpg';
import haonanZhouImage from '../assets/images/Haonan Zhou.jpg';
import anastasiyaZavyalovaImage from '../assets/images/Anastasiya Zavyalova.jpg';
import tylerRansomImage from '../assets/images/Tyler Ransom.jpg';
import toddPugatchImage from '../assets/images/Todd Pugatch.jpg';
import evanTaylorImage from '../assets/images/Evan J. Taylor.jpg';
import bruceSacerdoteImage from '../assets/images/Bruce Sacerdote.jpg';
import jeanImbsImage from '../assets/images/Jean Imbs.jpg';
import simonEssigAbergImage from '../assets/images/Simon Essig Aberg.jpg';
import karenMacoursImage from '../assets/images/Karen Macours.jpg';
import johnDuffyImage from '../assets/images/John Duffy.jpg';
import stephenTerryImage from '../assets/images/Stephen Terry.jpg';
import patrickFrancoisImage from '../assets/images/Patrick Francois.jpg';

const gridImages = [
  firstAvatar,
  markMontgomeryImage,
  janSchymikImage,
  johannesHaushoferImage,
  madhavAneyImage,
  haonanZhouImage,
  anastasiyaZavyalovaImage,
  tylerRansomImage,
  toddPugatchImage,
  evanTaylorImage,
  bruceSacerdoteImage,
  timothyGuinnane,
  jeanImbsImage,
  simonEssigAbergImage,
  karenMacoursImage,
  johnDuffyImage,
  stephenTerryImage,
  patrickFrancoisImage,
];

export default function Main() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeContent, setActiveContent] = useState(null);

  const onCircleClick = () => {
    setActiveContent(null);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#8B4C23] font-serif">
      <main className="px-4 sm:px-6 md:px-12 py-12 sm:py-14 md:py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 justify-items-center gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 md:gap-x-8 md:gap-y-12 lg:gap-x-12 lg:gap-y-16">
          {gridImages.map((src, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <button
                onClick={onCircleClick}
                className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full bg-amber-100 shadow-md border border-amber-200 transition-transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-amber-300 bg-cover bg-center"
                style={{ backgroundImage: `url(${src})` }}
                aria-label={`Open item ${idx + 1}`}
              />
            </div>
          ))}
        </div>
      </main>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <PeopleTemplate content={activeContent} />
      </Modal>
    </div>
  );
}
