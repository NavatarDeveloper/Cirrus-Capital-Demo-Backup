/*
This file is generated and isn't the actual source code for this
managed global class.
This read-only file shows the class's global constructors,
methods, variables, and properties.
To enable code to compile, all methods return null.
*/
global class InvocableGeocoder {
    global InvocableGeocoder() {

    }
    @InvocableMethod(label='Geocode Record' description='Geocode a record and return latitude and longitude.')
    global static List<geopointe.InvocableGeocoder.GeocodeResult> geocodeRecord(List<geopointe.InvocableGeocoder.GeocodeInput> input) {
        return null;
    }
global class GeocodeInput {
    @InvocableVariable(label='Record ID' description='The Id of the record to geocode' required=false)
    global Id recordId;
    global GeocodeInput() {

    }
}
global class GeocodeResult {
    @InvocableVariable(label='Geocode Quality' description='Quality of the geocode result' required=false)
    global String geocodeQuality;
    @InvocableVariable(label='Latitude' description='Latitude of the geocoded record' required=false)
    global Decimal latitude;
    @InvocableVariable(label='Longitude' description='Longitude of the geocoded record' required=false)
    global Decimal longitude;
    @InvocableVariable(label='Message' description='Error message if geocoding failed' required=false)
    global String message;
    @InvocableVariable(label='Record ID' description='The Id of the record being geocoded' required=false)
    global Id recordId;
    @InvocableVariable(label='Success' description='Indicates whether the geocoding was successful' required=false)
    global Boolean success;
    global GeocodeResult() {

    }
}
global class InvocableGeocoderException extends Exception {
}
}
