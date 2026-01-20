"use client";

import React, { useState } from 'react';
import Question from '../Questions/Question';

const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { question: 'How many team members can I invite?', answer: 'You can invite up to 10 team members.' },
    { question: 'What is the maximum file upload size?', answer: 'No more than 2GB. All files in your account must fit your allotted storage space.' },
    { question: 'How do I reset my password?', answer: 'Click "Forgot password" on the login page.' },
    { question: 'Can I cancel my subscription?', answer: 'Yes, you can cancel anytime from settings.' },
    { question: 'Do you provide additional support?', answer: 'Yes, 24/7 via chat and email.' },
  ];

  return (
    <div className='max-lg:w-full'>
      <h1 className='max-lg:text-center text-[32px] font-bold text-[rgba(30,31,54,1)] mb-11.25 max-lg:mb-5'>FAQ</h1>

      <div className='w-full h-70 flex flex-col gap-4 text-[14px] max-lg:text-[13px] text-[rgba(75,76,95,1)]'>
        {faqs.map((faq, index) => (
          <Question
            key={index}
            question={faq.question}
            answer={faq.answer}
            isOpen={openIndex === index}
            setIsOpen={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Faq;
