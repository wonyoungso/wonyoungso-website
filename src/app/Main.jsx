import React, { Component } from 'react';
import { connect } from 'react-redux';
import { windowResize, changeProjects, changeArticles } from './actions';
import { Header, Footer } from './components';
import _ from 'lodash';
import { Route, Routes } from 'react-router';
import works from './data/works';
import Firstpage from './pages/Firstpage';
import Profile from './pages/Profile';
import Project from './pages/Project';
import Articles from './pages/Articles';
import "./stylesheets/style.scss";

class Main extends Component {
  
  componentDidMount(){

    this.props.dispatch(changeProjects(works.works));
    this.props.dispatch(changeArticles(works.articles));

    window.addEventListener('resize', this.resizeHandler.bind(this));
    this.resizeHandler();

  }

  resizeHandler(e){
    this.props.dispatch(windowResize({
      width: window.innerWidth,
      height: window.innerHeight
    }));
    
  }

  render() {
    return (
      <section>
        <Header />

        <Routes>
          <Route path="/" element={<Profile />} />
          <Route path="/projects/grid" element={<Firstpage isGrid />} />
          <Route path="/projects/list" element={<Firstpage />} />
          <Route path="/projects" element={<Firstpage />} />
          <Route path="/publications" element={<Articles />} />
          <Route path="/:permalink" element={<Project />} />
        </Routes>

        <Footer />
      </section>
    );
  }
}

let mapStateToProps = (state) => {
  return state;
}

export default connect(mapStateToProps)(Main);