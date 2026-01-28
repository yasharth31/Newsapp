import React, { Component } from 'react'
import Newsitem from './newsitem';
import Spinner from './spinner';
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";


export class News extends Component {

  static defaultProps = {
    country : 'in',
    pageSize : 6 ,
    category : 'general'
  }
  static propTypes = {
    country : PropTypes.string,
    pageSize : PropTypes.number,
    category : PropTypes.string
  }
  
  constructor (props){
      super(props);
      this.state = {
        articles: [],
        loading: true,
        page:1,
        totalResults:0
      }
      document.title = `${this.props.category}`.charAt(0).toUpperCase() + `${this.props.category}`.slice(1) + " - News Now" ;
    }
    async updatenews(){
      this.props.setProgress(7)
      let url = `https://newsapi.org/v2/top-headlines?country=us&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page}&pageSize=${this.props.pageSize}`;
      this.setState({loading: true});
      this.props.setProgress(30)
      let data = await fetch(url);
      let ps = await data.json();
      this.props.setProgress(70)
      this.setState({
        articles : ps.articles || [],
        totalResults: ps.totalResults || 0,
      loading: false
      
    })
    console.log(ps);

    this.props.setProgress(100)
  }
    async componentDidMount(){
      this.updatenews();
    }
    handlenext = async () =>{
     this.setState({page: this.state.page+1});
     this.updatenews();
    }
    handleprevious = async () =>{
       this.setState({page: this.state.page-1});
       this.updatenews();
    }
    fetchMoreData = async() => {
    const nextpage = this.state.page + 1;
    this.setState({page: nextpage});
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${nextpage}&pageSize=${this.props.pageSize}`;
      this.setState({loading: true});
      let data = await fetch(url);
      let ps = await data.json();
      this.setState({
        articles :this.state.articles.concat(ps.articles || []),
        totalResults: ps.totalResults || this.state.totalResults,
      loading: false
    })
    
  };
  render() {
    return (
      <div className="container my-3">
        <h2 className="text-center" style={{margin: '40px 0px', marginTop:'90px'}}>News Now - Top  {this.props.category.charAt(0).toUpperCase() + this.props.category.slice(1)} News HeadLines</h2>
        
       <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchMoreData}
          hasMore={this.state.articles.length < this.state.totalResults }
          loader= <Spinner />
        >
      <div className="container">
        <div className = "row">
          
          
           {this.state.articles.map((element) => {
            return <div className = "col-md-4" key={element.url}>
              <Newsitem  title={element.title} description={element.description} imgUrl ={element.urlToImage} newsurl = {element.url} author={element.author} date = {element.publishedAt} source = {element.source.name}/>
              </div>
            }
          )}
            
          
         
        </div> 
        
        
      </div>
      </InfiniteScroll>
      </div>
    )
  }
}

export default News
