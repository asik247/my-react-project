import React, { Suspense } from 'react';
import Navbar from './Components/Navbar/Navbar';
import Bottoles from './Components/Bottoles/Bottoles';
import Footer from './Components/Footer/Footer';

const App = () => {
  // fetch all Bottols data;
  const promiseBottoles = fetch("./Bottols.json")
    .then(res => res.json())
  // console.log(promiseBottoles);
  return (
    <div>
      {/* navbar code start here; */}
      <Navbar></Navbar>
      <h1 className='font-bold text-2xl text-center mt-10'>All Bottoles Here.</h1>

      {/* All Bottoles code start here; */}
      <Suspense fallback={<h1><span className="loading loading-ring loading-xl"></span></h1>}>
        <Bottoles promiseBottoles={promiseBottoles}></Bottoles>
      </Suspense>

      {/* Footer added */}
      <Footer></Footer>
    </div>
  );
};

export default App;