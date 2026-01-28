import React, { Component } from 'react'

export class Newsitem extends Component {
  
  render() {

    let {title,description,imgUrl, newsurl, author, date, source} = this.props;
    return (
      <div className="container my-3">
        <div className="card" >
        
            <div style={{display: 'flex', 
                        justifyContent: 'flex-end',
                        position: 'absolute', 
                        right: '0'}}>
            <span className ="badge rounded-pill bg-danger" style={{left: '90%' , zIndex:1}}>
                  {source}
             </span>
             </div>
               <img src={!imgUrl? "https://cdn.mos.cms.futurecdn.net/Cbr2QUzqwxbjEbBPJMyFhB-1920-80.jpg" : imgUrl} alt="..."/>
          <div className="card-body">
            <h5 className="card-title">{title}</h5>
            <p className="card-text">{description}</p>
            <p className="card-text"><small className="text-body-secondary">By {!author?"Unknown":author} updated {new Date(date).toGMTString()} </small></p>
            <a rel = "noopener noreferrer" href={newsurl} target = "_blank" className="btn btn-sm btn-dark">Read More</a>
          </div>
        </div>
      </div>
    )
  }
}

export default Newsitem
