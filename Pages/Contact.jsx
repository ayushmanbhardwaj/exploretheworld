import React from 'react'

export const Contact = () => {
   
  
  const handleformSubmit=(formdata)=>{
   
    const forminputdata = Object.fromEntries(formdata.entries());
    console.log(forminputdata)

  }

  return (
    <section className='section-contact'>
      <h2  className='container-title'>CONTACT US</h2>
      <div className='contact-wrapper '>
      <form action={handleformSubmit}>
        <input clasname=' form-control' type="text" name="username" autoComplete='off' required placeholder='enter your name' />
        <input clasname=' form-control' type="email" name="email"  autoComplete='off' required placeholder='enter your email'/>
        <textarea  className='form-control' name="message" rows='10' required autoComplete='off' ></textarea>      
        <button type='submit' value='send'>SEND</button>
      </form>
      </div>

     
      
    </section>
  )
}

