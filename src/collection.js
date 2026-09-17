import React, {Component} from "react"
import {BrowserRouter as Router} from "react-router-dom";
import DocumentMeta from 'react-document-meta';

import Titlebox from "./components/titlebox"
import DetandToolbox from "./components/detailandtoolbox"
import Footdetail from "./components/footerdetails"
import thewords from "./words"

export default class Collection extends Component {
    constructor(props) {
    super(props);
    this.state = {
      newheadline : <div className="headlinebox"><p className="headlinetext">Looks better on desktop or laptop :)</p></div>,
      thewords: thewords,

    }
}

  getThumbText = (theTB) => {
        this.setState({newheadline: theTB});
    }


componentDidMount() {
  this.setState({thep1 : <p className="bgweirdtextbw" style={{lineHeight:(Math.random() * (1)).toFixed(2)+'em', animationName: 'parentwrapbw', animationDuration: (Math.random() * (15-2)+2).toFixed(2)+'s', animationTimingFunction: 'linear', animationIterationCount: 'infinite', animationDelay: (Math.random() * (7)).toFixed(2)+'s',fontSize: (Math.random() * (8-3)+3).toFixed(3)+'em', opacity: (Math.random() * (0.7-0.3)+0.3).toFixed(3), top:(Math.random() * (105-5)+5)+'%' }}>{this.state.thewords[Math.floor(Math.random() * Math.floor(this.state.thewords.length))]}</p>,
    thep2 : <p className="bgweirdtextbw" style={{lineHeight:(Math.random() * (1)).toFixed(2)+'em', animationName: 'parentwrapbw', animationDuration: (Math.random() * (15-2)+2).toFixed(2)+'s', animationTimingFunction: 'linear', animationIterationCount: 'infinite', animationDelay: (Math.random() * (7)).toFixed(2)+'s',fontSize: (Math.random() * (8-3)+3).toFixed(3)+'em', opacity: (Math.random() * (0.7-0.3)+0.3).toFixed(3), top:(Math.random() * (105-5)+5)+'%' }}>{this.state.thewords[Math.floor(Math.random() * Math.floor(this.state.thewords.length))]}</p>,
    thep3 : <p className="bgweirdtextbw" style={{lineHeight:(Math.random() * (1)).toFixed(2)+'em', animationName: 'parentwrapbw', animationDuration: (Math.random() * (15-2)+2).toFixed(2)+'s', animationTimingFunction: 'linear', animationIterationCount: 'infinite', animationDelay: (Math.random() * (7)).toFixed(2)+'s',fontSize: (Math.random() * (8-3)+3).toFixed(3)+'em', opacity: (Math.random() * (0.7-0.3)+0.3).toFixed(3), top:(Math.random() * (105-5)+5)+'%' }}>{this.state.thewords[Math.floor(Math.random() * Math.floor(this.state.thewords.length))]}</p>,
    thep4 : <p className="bgweirdtextbw" style={{lineHeight:(Math.random() * (1)).toFixed(2)+'em', animationName: 'parentwrapbw', animationDuration: (Math.random() * (15-2)+2).toFixed(2)+'s', animationTimingFunction: 'linear', animationIterationCount: 'infinite', animationDelay: (Math.random() * (7)).toFixed(2)+'s',fontSize: (Math.random() * (8-3)+3).toFixed(3)+'em', opacity: (Math.random() * (0.7-0.3)+0.3).toFixed(3), top:(Math.random() * (105-5)+5)+'%' }}>{this.state.thewords[Math.floor(Math.random() * Math.floor(this.state.thewords.length))]}</p>,
    thep5 : <p className="bgweirdtextbw" style={{lineHeight:(Math.random() * (1)).toFixed(2)+'em', animationName: 'parentwrapbw', animationDuration: (Math.random() * (15-2)+2).toFixed(2)+'s', animationTimingFunction: 'linear', animationIterationCount: 'infinite', animationDelay: (Math.random() * (7)).toFixed(2)+'s',fontSize: (Math.random() * (8-3)+3).toFixed(3)+'em', opacity: (Math.random() * (0.7-0.3)+0.3).toFixed(3), top:(Math.random() * (105-5)+5)+'%' }}>{this.state.thewords[Math.floor(Math.random() * Math.floor(this.state.thewords.length))]}</p>,
    thep6 : <p className="bgweirdtextbw" style={{lineHeight:(Math.random() * (1)).toFixed(2)+'em', animationName: 'parentwrapbw', animationDuration: (Math.random() * (15-2)+2).toFixed(2)+'s', animationTimingFunction: 'linear', animationIterationCount: 'infinite', animationDelay: (Math.random() * (7)).toFixed(2)+'s',fontSize: (Math.random() * (8-3)+3).toFixed(3)+'em', opacity: (Math.random() * (0.7-0.3)+0.3).toFixed(3), top:(Math.random() * (105-5)+5)+'%' }}>{this.state.thewords[Math.floor(Math.random() * Math.floor(this.state.thewords.length))]}</p>,
    thep7 : <p className="bgweirdtextbw" style={{lineHeight:(Math.random() * (1)).toFixed(2)+'em', animationName: 'parentwrapbw', animationDuration: (Math.random() * (15-2)+2).toFixed(2)+'s', animationTimingFunction: 'linear', animationIterationCount: 'infinite', animationDelay: (Math.random() * (7)).toFixed(2)+'s',fontSize: (Math.random() * (8-3)+3).toFixed(3)+'em', opacity: (Math.random() * (0.7-0.3)+0.3).toFixed(3), top:(Math.random() * (105-5)+5)+'%' }}>{this.state.thewords[Math.floor(Math.random() * Math.floor(this.state.thewords.length))]}</p>,
    thep8 : <p className="bgweirdtext" style={{lineHeight:(Math.random() * (1)).toFixed(2)+'em', animationName: 'parentwrap', animationDuration: (Math.random() * (15-2)+2).toFixed(2)+'s', animationTimingFunction: 'linear', animationIterationCount: 'infinite', animationDelay: (Math.random() * (7)).toFixed(2)+'s',fontSize: (Math.random() * (8-3)+3).toFixed(3)+'em', opacity: (Math.random() * (0.7-0.3)+0.3).toFixed(3), top:(Math.random() * (105-5)+5)+'%' }}>{this.state.thewords[Math.floor(Math.random() * Math.floor(this.state.thewords.length))]}</p>,
    thep9 : <p className="bgweirdtext" style={{lineHeight:(Math.random() * (1)).toFixed(2)+'em', animationName: 'parentwrap', animationDuration: (Math.random() * (15-2)+2).toFixed(2)+'s', animationTimingFunction: 'linear', animationIterationCount: 'infinite', animationDelay: (Math.random() * (7)).toFixed(2)+'s',fontSize: (Math.random() * (8-3)+3).toFixed(3)+'em', opacity: (Math.random() * (0.7-0.3)+0.3).toFixed(3), top:(Math.random() * (105-5)+5)+'%' }}>{this.state.thewords[Math.floor(Math.random() * Math.floor(this.state.thewords.length))]}</p>,
    thep10 : <p className="bgweirdtextbw" style={{lineHeight:(Math.random() * (1)).toFixed(2)+'em', animationName: 'parentwrapbw', animationDuration: (Math.random() * (15-2)+2).toFixed(2)+'s', animationTimingFunction: 'linear', animationIterationCount: 'infinite', animationDelay: (Math.random() * (7)).toFixed(2)+'s',fontSize: (Math.random() * (8-3)+3).toFixed(3)+'em', opacity: (Math.random() * (0.7-0.3)+0.3).toFixed(3), top:(Math.random() * (105-5)+5)+'%' }}>{this.state.thewords[Math.floor(Math.random() * Math.floor(this.state.thewords.length))]}</p>,
    thep11 : <p className="bgweirdtext" style={{lineHeight:(Math.random() * (1)).toFixed(2)+'em', animationName: 'parentwrap', animationDuration: (Math.random() * (15-2)+2).toFixed(2)+'s', animationTimingFunction: 'linear', animationIterationCount: 'infinite', animationDelay: (Math.random() * (7)).toFixed(2)+'s',fontSize: (Math.random() * (8-3)+3).toFixed(3)+'em', opacity: (Math.random() * (0.7-0.3)+0.3).toFixed(3), top:(Math.random() * (105-5)+5)+'%' }}>{this.state.thewords[Math.floor(Math.random() * Math.floor(this.state.thewords.length))]}</p>,
    thep12 : <p className="bgweirdtext" style={{lineHeight:(Math.random() * (1)).toFixed(2)+'em', animationName: 'parentwrap', animationDuration: (Math.random() * (15-2)+2).toFixed(2)+'s', animationTimingFunction: 'linear', animationIterationCount: 'infinite', animationDelay: (Math.random() * (7)).toFixed(2)+'s',fontSize: (Math.random() * (8-3)+3).toFixed(3)+'em', opacity: (Math.random() * (0.7-0.3)+0.3).toFixed(3), top:(Math.random() * (105-5)+5)+'%' }}>{this.state.thewords[Math.floor(Math.random() * Math.floor(this.state.thewords.length))]}</p>,
    thep13 : <p className="bgweirdtext" style={{lineHeight:(Math.random() * (1)).toFixed(2)+'em', animationName: 'parentwrap', animationDuration: (Math.random() * (15-2)+2).toFixed(2)+'s', animationTimingFunction: 'linear', animationIterationCount: 'infinite', animationDelay: (Math.random() * (7)).toFixed(2)+'s',fontSize: (Math.random() * (8-3)+3).toFixed(3)+'em', opacity: (Math.random() * (0.7-0.3)+0.3).toFixed(3), top:(Math.random() * (105-5)+5)+'%' }}>{this.state.thewords[Math.floor(Math.random() * Math.floor(this.state.thewords.length))]}</p>,
    thep14 : <p className="bgweirdtext" style={{lineHeight:(Math.random() * (1)).toFixed(2)+'em', animationName: 'parentwrap', animationDuration: (Math.random() * (15-2)+2).toFixed(2)+'s', animationTimingFunction: 'linear', animationIterationCount: 'infinite', animationDelay: (Math.random() * (7)).toFixed(2)+'s',fontSize: (Math.random() * (8-3)+3).toFixed(3)+'em', opacity: (Math.random() * (0.7-0.3)+0.3).toFixed(3), top:(Math.random() * (105-5)+5)+'%' }}>{this.state.thewords[Math.floor(Math.random() * Math.floor(this.state.thewords.length))]}</p>,
    thep15 : <p className="bgweirdtext" style={{lineHeight:(Math.random() * (1)).toFixed(2)+'em', animationName: 'parentwrap', animationDuration: (Math.random() * (15-2)+2).toFixed(2)+'s', animationTimingFunction: 'linear', animationIterationCount: 'infinite', animationDelay: (Math.random() * (7)).toFixed(2)+'s',fontSize: (Math.random() * (8-3)+3).toFixed(3)+'em', opacity: (Math.random() * (0.7-0.3)+0.3).toFixed(3), top:(Math.random() * (105-5)+5)+'%' }}>{this.state.thewords[Math.floor(Math.random() * Math.floor(this.state.thewords.length))]}</p>
});
    }

  render() {

const meta = {
      title: "AHTAR",
      description: 'Where Ali Razzak demonstrates what he spends his time doing as a artist and bioinformatician in hopes of impressing you.',
      canonical: 'https://alirazzak.info',
      meta: {
        charset: 'utf-8',
        name: {
          keywords: 'bioinformatician,structural,biochemist,web developer, underground fashion, weird music, graphic design, machine learning, digital malpropriation, experimental, biomedical, biostatistician,'
        }
      }
    };

  return (
  <DocumentMeta {...meta}>
  <div className="parentwrap">
  {this.state.thep1}
  {this.state.thep2}
  {this.state.thep3}
  {this.state.thep4}
  {this.state.thep5}
  {this.state.thep6}
  {this.state.thep7}
  {this.state.thep8}
  {this.state.thep9}
  {this.state.thep10}
  {this.state.thep11}
  {this.state.thep12}
  {this.state.thep13}
  {this.state.thep14}
  {this.state.thep15}
    <div className="parent">
      <Router>
        <div className="bodyfake">
          <div className="headline">
            <div className="headlineboxwrap">
              {this.state.newheadline}
            </div>
          </div>
          <div className="flexbody">
            <div className="leftbox">
              <Titlebox onSelectTB={this.getThumbText} />
            </div>
            <DetandToolbox onSelectTB={this.getThumbText} />
          </div>
          <div className="footer">
            <Footdetail onSelectTB={this.getThumbText} />
          </div>
        </div>
      </Router>
    </div>
  </div>
  </DocumentMeta>
  );
}
}
