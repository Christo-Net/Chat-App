import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

let interval;

export const CardStack = ({
  items,
  offset = 10,
  scaleFactor = 0.06,
  currentIndex = 0
}) => {
  const CARD_OFFSET = offset;
  const SCALE_FACTOR = scaleFactor;
  const [cards, setCards] = useState(items);
  const [activeIndex, setActiveIndex] = useState(currentIndex);

  useEffect(() => {
    setActiveIndex(currentIndex);
  }, [currentIndex]);

  useEffect(() => {
    setCards(items);
  }, [items]);

  return (
    <div className="relative h-60 w-60 md:h-60 md:w-96">
      {cards.map((card, index) => {
        const position = (index - activeIndex + cards.length) % cards.length;
        
        return (
          <motion.div
            key={card.id}
            className="absolute bg-white h-60 w-60 md:h-60 md:w-96 rounded-3xl p-6 shadow-xl border border-neutral-200 shadow-black/[0.1] flex flex-col justify-between"
            style={{
              transformOrigin: "top center",
            }}
            animate={{
              top: position * -CARD_OFFSET,
              scale: 1 - position * SCALE_FACTOR,
              zIndex: cards.length - position,
              opacity: position < 3 ? 1 : 0,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20
            }}
          >
            <div className="font-normal text-neutral-700">
              {card.content}
            </div>
            <div>
              <p className="text-neutral-900 font-bold text-lg">
                {card.name}
              </p>
              <p className="text-neutral-500 font-normal">
                {card.designation}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};