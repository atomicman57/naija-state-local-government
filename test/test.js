'use strict';

var assert = require('assert');
var naijaStates = require('..');
var statesAndLocalGov = require('../src/statesAndLocalGov.json')


describe('naija-state-local-gov', function() {
    it('#all()', function() {
        var response = naijaStates.all();

        assert.equal(response.length, 37);
        assert.equal(typeof response, typeof []);
        assert.equal(response[1].state, statesAndLocalGov[1].state);
        assert.equal(response[1].lgas.length, statesAndLocalGov[1].lgas.length);
    });

    it('#states()', function() {
        var response = naijaStates.states();

        assert.equal(response.length, 37);
        assert.equal(typeof response, typeof []);
        assert.equal(response[1], statesAndLocalGov[1].state);
        assert.equal(response[36], 'Zamfara');
    });

    it('#senatorial_districts()', function() {
        var response = naijaStates.senatorial_districts('Lagos');
       
        assert.equal(response.length, 3);
    });

    it('#lgas()', function() {
        var response = naijaStates.lgas('Lagos');

        assert.equal(response.state, 'Lagos');
        assert.equal(response.lgas.length, 20);
    });

    // Expected totals: 768 local government areas (1999 Constitution, section 3(6)
    // and First Schedule, Part I) plus the 6 area councils of the FCT.
    var LGA_COUNTS = {
        'Abia': 17,
        'Adamawa': 21,
        'Akwa Ibom': 31,
        'Anambra': 21,
        'Bauchi': 20,
        'Benue': 23,
        'Borno': 27,
        'Bayelsa': 8,
        'Cross River': 18,
        'Delta': 25,
        'Ebonyi': 13,
        'Edo': 18,
        'Ekiti': 16,
        'Enugu': 17,
        'Federal Capital Territory': 6,
        'Gombe': 11,
        'Imo': 27,
        'Jigawa': 27,
        'Kebbi': 21,
        'Kaduna': 23,
        'Kano': 44,
        'Kogi': 21,
        'Katsina': 34,
        'Kwara': 16,
        'Lagos': 20,
        'Nassarawa': 13,
        'Niger': 25,
        'Ogun': 20,
        'Ondo': 18,
        'Osun': 30,
        'Oyo': 33,
        'Plateau': 17,
        'Rivers': 23,
        'Sokoto': 23,
        'Taraba': 16,
        'Yobe': 17,
        'Zamfara': 14
    };

    it('has the right number of LGAs in every state', function() {
        var actual = {};
        naijaStates.all().forEach(function(item) {
            actual[item.state] = item.lgas.length;
        });

        assert.deepEqual(actual, LGA_COUNTS);
    });

    it('has 774 LGAs in total', function() {
        var total = naijaStates.all().reduce(function(sum, item) {
            return sum + item.lgas.length;
        }, 0);

        assert.equal(total, 774);
    });

    it('does not list an LGA twice in the same state', function() {
        naijaStates.all().forEach(function(item) {
            var seen = {};
            item.lgas.forEach(function(lga) {
                var key = lga.toLowerCase().replace(/[^a-z]/g, '');
                assert(!seen[key], item.state + ' lists "' + lga + '" twice');
                seen[key] = true;
            });
        });
    });
});
