function _defineProperty(obj, key, value) {if (key in obj) {Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true });} else {obj[key] = value;}return obj;}const data = {
    "Lorem": Math.random(),
    "Ipsum": Math.random(),
    "Dolor": Math.random(),
    "Eiusmod": Math.random(),
    "Tempor": Math.random() };
  
  
  class ProgressArc extends React.Component {constructor(...args) {super(...args);_defineProperty(this, "getSVG",
  
  
  
  
  
  
  
  
  
      () => {
        return (
          d3.select(`#${this.props.arcID}`).select('g'));
  
      });_defineProperty(this, "arc",
  
      () => {
        let { width, height, pathStyle } = this.props;
        let radius = Math.min(width, height) / 2;
        return (
          d3.arc().
          innerRadius(radius - pathStyle.width).
          outerRadius(radius).
          startAngle(0));
  
      });_defineProperty(this, "addArc",
  
      () => {
        let { pathStyle } = this.props;
        return (
          this.getSVG().append("path").
          datum({ endAngle: 0 }).
          style("fill", pathStyle.fill).
          attr("d", this.arc()));
  
      });_defineProperty(this, "arcTween",
  
      (transition, newAngle, arc) => {
        transition.attrTween('d', d => {
          const interpolate = d3.interpolate(d.endAngle, newAngle);
          const newArc = d;
          return t => {
            newArc.endAngle = interpolate(t);
            return arc(newArc);
          };
        });
      });}componentDidMount() {this.addArc();this.addArc().remove();this.addArc().transition().duration(750).call(this.arcTween, 2 * Math.PI * this.props.data.value, this.arc());}
  
    render() {
      let { width, height, arcID, data } = this.props;
      return /*#__PURE__*/(
        React.createElement("svg", { id: arcID, height: width, width: height }, /*#__PURE__*/
        React.createElement("g", { transform: `translate(${width / 2},${height / 2})` }), /*#__PURE__*/
  
        React.createElement("g", { transform: `translate(${width / 2},${height / 2})` }, /*#__PURE__*/
        React.createElement("text", { style: {
            textAnchor: 'middle' } }, /*#__PURE__*/
  
        React.createElement("tspan", { x: "0", dy: "0", className: this.props.valueClass },
        (data.value * 100).toFixed(2) + '%'), /*#__PURE__*/
  
        React.createElement("tspan", { x: "0", dy: "20", className: this.props.labelClass },
        data.text)))));
  
  
  
  
  
    }}
  ;
  
  class Tile extends React.Component {constructor(...args) {super(...args);_defineProperty(this, "getStyles",
      () => {
        return {
          tile: {
            width: 500,
            height: 250,
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#ffffff',
            boxShadow: '0 0 5px rgba(25, 25, 25, 0.25)' },
  
          title: {
            borderBottom: '1px solid #D5DCE4',
            width: '100%',
            height: 30,
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center' },
  
          text: {
            fontSize: '1em',
            marginLeft: 20 } };
  
  
      });}
  
    render() {
      const styles = this.getStyles();
      return /*#__PURE__*/(
        React.createElement("div", { className: this.props.outerClass, style: Object.assign({}, styles.tile, this.props.tileStyle) },
        this.props.content));
  
  
    }}
  
  
  class Results extends React.Component {
    render() {
      return /*#__PURE__*/(
        React.createElement("div", { className: "summary" },
        _.map(data, (value, key) => {
          let percentage;
          if (value > 1) {
            percentage = 1;
          } else if (value < 0) {
            percentage = 0;
          } else {
            percentage = value;
          }
          return /*#__PURE__*/(
            React.createElement(Tile, {
              key: key,
              tileStyle: {
                width: 180,
                height: 180,
                flexShrink: 0,
                borderRadius: '50%',
                alignItems: 'center',
                justifyContent: 'center' },
  
              content: /*#__PURE__*/
              React.createElement(ProgressArc, {
                data: {
                  value: percentage,
                  text: key },
  
                arcID: `test--svg--${key}`,
                height: 140,
                width: 140,
                pathStyle: {
                  width: 10,
                  fill: '#BA6A5D' },
  
  
                valueClass: 'summary--tiles--value',
                labelClass: 'summary--tiles--label' }) }));
  
  
  
  
        })));
  
    }}
  ;
  
  ReactDOM.render( /*#__PURE__*/React.createElement(Results, null), document.getElementById('app'));