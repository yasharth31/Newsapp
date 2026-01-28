import './App.css';
import NavBar from './component/navbar';
import News from './component/news';

import { 
         BrowserRouter as Router,
         Routes,
         Route } from 'react-router-dom';




import React, { Component } from 'react';
import LoadingBar from "react-top-loading-bar";

export default class App extends Component {

  apiKey = process.env.REACT_APP_NEWS_API

  state = {
    progress: 0
  }
  setProgress = (progress) =>{
    this.setState({progress: progress})
  }
  render() {
    console.log("API KEY:", this.apiKey);
    return (
      <div>
        <Router>
        <NavBar/>
        <LoadingBar
        height={3}
        color="#f11946"
        progress={this.state.progress}
        
      />
        <Routes>
          <Route  path= "/" element={<News setProgress = {this.setProgress} apiKey = {this.apiKey} key="general" pageSize={6} country="in" category="general"/>}/>
          <Route  path= "/general" element={<News setProgress = {this.setProgress} apikey = {this.apiKey} key="general" pageSize={6} country="in" category="general"/>}/>
          <Route  path= "/sport" element={<News setProgress = {this.setProgress} apiKey = {this.apiKey} key="sport" pageSize={6} country="in" category="sport"/>}/>
          <Route  path= "/business" element={<News setProgress = {this.setProgress} apiKey = {this.apiKey} key="business" pageSize={6} country="in" category="business"/>}/>
          <Route  path= "/entertainment" element={<News setProgress = {this.setProgress} apiKey = {this.apiKey} key="entertainment" pageSize={6} country="in" category="entertainment"/>}/>
          <Route  path= "/health" element={<News setProgress = {this.setProgress} apiKey = {this.apiKey} key="health" pageSize={6} country="in" category="health"/>}/>
          <Route  path= "/science" element={<News setProgress = {this.setProgress} apiKey = {this.apiKey} key="science" pageSize={6} country="in" category="science"/>}/>
          <Route  path= "/technology" element={<News setProgress = {this.setProgress} apiKey = {this.apiKey} key="technology" pageSize={6} country="in" category="technology"/>}/>
          
          

        </Routes>
        </Router>
      </div>
    )
  }
}
