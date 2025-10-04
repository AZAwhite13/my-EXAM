import React from 'react';

const CategoriesSection = () => {
  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <section>
            <img src="/Background.png"   />
          </section>
          <section>
            <img src="/Background.svg" />
          </section>
          <section>
            <img src="/20.svg" />
          </section>
          <section>
            <img src="/21.svg"/>
          </section>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;