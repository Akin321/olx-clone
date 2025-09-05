import React from 'react'
import Navbar from '../Navbar/Navbar'
import { useState } from 'react';
import Login from '../Modal/Login';
import Sell from '../Modal/sell';
import Card from '../Cards/Cards'
import { useEffect } from 'react';
import { ItemsContext } from '../Context/Item';
const Home = () => {
    const [openModal,setModal]=useState(false);
    const [openModalSell,setModalSell]=useState(false);


    const toggleModal=()=>{
        setModal(!openModal)
    }
    const toggleModalSell=()=>{
        setModalSell(!openModalSell)
    }

      const itemsCtx =ItemsContext();

        useEffect(()=>{
    console.log('Updated Items:' ,itemsCtx.items);

  },[itemsCtx.items])


  return (
    <div>
      <Navbar toggleModal={toggleModal} toggleModalSell={toggleModalSell}/>
      <Login toggleModal={toggleModal} status={openModal}></Login>
      <Sell setItems={(itemsCtx).setItems} toggleModalSell={toggleModalSell} status={openModalSell} toggleModal={toggleModal}  />
      <Card items={(itemsCtx.items) || []}/>
    </div>
  )
}

export default Home
