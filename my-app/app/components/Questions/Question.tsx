import React from 'react'

type QuestionProps = {
  question: string;
  answer: string;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const Question = ({ question, answer, isOpen, setIsOpen }: QuestionProps) => {
  return (
    <button onClick={() => setIsOpen(!isOpen)} className='w-87.5 max-md:w-full max-w-full pb-4.5 border-b border-[rgba(232,232,234,1)] flex flex-col gap-2.75 text-left cursor-pointer'>
      <div className='w-full flex items-center justify-between'>
        <p className={`${isOpen ? 'text-[rgba(30,31,54,1)] font-bold' : 'hover:text-[rgba(244,123,86,1)]'}`}>{question}</p>
        <img src="/arrow.svg" className={ `transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0' }`} alt="" />
      </div>
      {isOpen && <p className='text-[12px] text-[rgba(120,120,135,1)]'>{answer}</p>}
    </button>
  )
}

export default Question