define( [ "jquery", "../../fork-examples/event-counter" ], function( jQuery, mountCounter ) {
  "use strict";
  function fixture() { return jQuery( "<section><button data-counter-add>Add one</button><output data-counter-value>0</output></section>" ).appendTo( "#qunit-fixture" ); }
  QUnit.module( "fork delegated event counter" );
  QUnit.test( "one increment, including after a second mount", function( assert ) {
    var root = fixture();
    mountCounter( root ); root.find( "button" ).trigger( "click" );
    assert.strictEqual( root.find( "output" ).text(), "1" );
    mountCounter( root ); root.find( "button" ).trigger( "click" );
    assert.strictEqual( root.find( "output" ).text(), "2", "mount is idempotent" );
  } );
  QUnit.test( "delegation and namespaced teardown", function( assert ) {
    var root = fixture(), other = 0, stop;
    root.on( "click.otherExample", "button", function() { other++; } );
    stop = mountCounter( root ); root.find( "button" ).remove();
    root.append( "<button data-counter-add>New button</button>" );
    root.find( "button" ).trigger( "click" );
    assert.strictEqual( root.find( "output" ).text(), "1", "new descendants work" );
    stop(); root.find( "button" ).trigger( "click" );
    assert.strictEqual( root.find( "output" ).text(), "1", "teardown stops counting" );
    assert.strictEqual( other, 2, "unrelated handler remains" );
  } );
  QUnit.test( "roots stay independent", function( assert ) {
    var a = fixture(), b = fixture(); mountCounter( a ); mountCounter( b );
    b.find( "button" ).trigger( "click" );
    assert.strictEqual( a.find( "output" ).text(), "0" );
    assert.strictEqual( b.find( "output" ).text(), "1" );
  } );
} );
