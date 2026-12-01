/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class InvocableDistanceCalculator {
    global InvocableDistanceCalculator() {

    }
    @InvocableMethod(label='Calculate Distances' description='Calculates the driving distance between two points.')
    global static List<geopointe.InvocableDistanceCalculator.Response> calculateDistances(List<geopointe.InvocableDistanceCalculator.Request> requests) {
        return null;
    }
global class Request {
    @InvocableVariable( description='Latitude of Destination' required=true)
    global Double destinationlat;
    @InvocableVariable( description='Longitude of Destination' required=true)
    global Double destinationlong;
    @InvocableVariable( description='Get Travel Time for the distance calculated(Returns Travel Time in Seconds. Uses additional. API Credits)' required=false)
    global Boolean getTravelTime;
    @InvocableVariable( description='Latitude of Origin' required=true)
    global Double originlat;
    @InvocableVariable( description='Longitude of Origin' required=true)
    global Double originlong;
    @InvocableVariable( description='Use OSRM for Distance Calculation instead of Google. Using OSRM does not use any daily API Credits(Daily Limit 2000)' required=true)
    global Boolean useOSRM;
    global Request() {

    }
}
global class Response {
    @InvocableVariable( required=false)
    global String debugLog;
    @InvocableVariable( required=false)
    global List<Double> travelDistance;
    @InvocableVariable( required=false)
    global List<Double> travelTime;
    global Response(List<Double> travelDistance, List<Double> travelTime, String debugLog) {

    }
}
}
