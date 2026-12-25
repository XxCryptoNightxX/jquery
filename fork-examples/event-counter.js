define( [ "jquery" ], function( jQuery ) {
  "use strict";
  return function mountCounter( root ) {
    var element = jQuery( root );
    element.off( ".forkCounter" );
    element.on( "click.forkCounter", "button[data-counter-add]", function() {
      var output = element.find( "[data-counter-value]" );
      output.text( ( Number( output.text() ) || 0 ) + 1 );
    } );
    return function unmountCounter() { element.off( ".forkCounter" ); };
  };
} );
