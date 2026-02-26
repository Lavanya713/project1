import React, { Component } from 'react'
import { data } from 'react-router-dom';
import Course from './Course';

export default class App extends Component {
  constructor(){
    super();
    this.state = {menu:[
      {name:"React Js",duration:"1hr",price:"Rs.713",img:"React.jpeg"},
      {name:"Web development",duration:"1hr",price:"Rs.137",img:"web.jpeg"},
      {name:"Java programming ",duration:"1hr",price:"Rs.130",img:"java.jpeg"},

    ]}
  }
  render() {
    const{menu}=this.state;
    return (
      <div>
        <div className='app'></div>
        <div className='header'>Course Catalog - 2500032388- Lavanya Vellanki</div>
        <div className='section'>
          {menu.map((data)=>(
            <Course data={data}/>
          ))}
          </div>
          <div className='footer'>Copyright @ 2026.All rights reserved. - Lavanya Vellanki</div>

      </div>
    )
  }
}
