import React from 'react';

export const SizeGuide: React.FC = () => {
  return (
    <div className="bg-white min-h-screen pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <h1 className="text-5xl font-serif mb-6">Size Guide</h1>
        <p className="text-xl text-gray-500 mb-12 font-light">Find your perfect fit. Our sizing is true to standard international measurements.</p>
        
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-black">
                        <th className="py-4 px-6 text-xs font-bold uppercase tracking-widest">US Men's</th>
                        <th className="py-4 px-6 text-xs font-bold uppercase tracking-widest">US Women's</th>
                        <th className="py-4 px-6 text-xs font-bold uppercase tracking-widest">UK</th>
                        <th className="py-4 px-6 text-xs font-bold uppercase tracking-widest">EU</th>
                        <th className="py-4 px-6 text-xs font-bold uppercase tracking-widest">CM</th>
                    </tr>
                </thead>
                <tbody className="text-sm">
                    {[
                        ['6', '7.5', '5.5', '38.5', '24'],
                        ['6.5', '8', '6', '39', '24.5'],
                        ['7', '8.5', '6', '40', '25'],
                        ['7.5', '9', '6.5', '40.5', '25.5'],
                        ['8', '9.5', '7', '41', '26'],
                        ['8.5', '10', '7.5', '42', '26.5'],
                        ['9', '10.5', '8', '42.5', '27'],
                        ['9.5', '11', '8.5', '43', '27.5'],
                        ['10', '11.5', '9', '44', '28'],
                        ['10.5', '12', '9.5', '44.5', '28.5'],
                        ['11', '12.5', '10', '45', '29'],
                        ['12', '13.5', '11', '46', '30'],
                    ].map((row, i) => (
                        <tr key={i} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                            {row.map((cell, j) => (
                                <td key={j} className="py-4 px-6 font-medium text-gray-600">{cell}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        <div className="mt-12 bg-gray-50 p-8 rounded-lg">
            <h3 className="font-serif text-lg font-bold mb-2">Still unsure?</h3>
            <p className="text-gray-600">
                Contact our fit experts for personalized advice. We can help you choose the right size based on the specific brand and model.
            </p>
        </div>
      </div>
    </div>
  );
};