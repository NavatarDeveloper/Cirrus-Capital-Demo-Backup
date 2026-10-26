export default function setFilter({ curData }) {
    /*
       this filter will set the values of allowd filters as per the selected field from the FIELD picklist.
       */
    var fieldType = curData.fDataType.toUpperCase();
    var options = [];
    if (fieldType != '') {
        switch (fieldType) {
            //case "MULTIPICKLIST", "EMAIL", "PHONE":
            //Replaced above line with below line by Lakshya on 2021-12-22 to resolve 00030333
            case "MULTIPICKLIST":
                options = [
                    { label: "equals", value: "=" },
                    { label: "not equal to", value: "!=" },
                    { label: "excludes", value: "excludes" },
                    { label: "includes", value: "includes" }
                ];
                break;
            case "BOOLEAN":
                options = [
                    { label: "equals", value: "=" },
                    { label: "not equal to", value: "!=" }
                ];
                break;
            //case "DATE", "DOUBLE", "CURRENCY", "PERCENT", "DATETIME":
            //Replaced above line with below 5 lines by Lakshya on 2021-12-22 to resolve 00030333
            case "CURRENCY":
            case "DATE":
            case "DATETIME":
            case "DOUBLE":
            case "INT":
            case "PERCENT":
                options = [
                    { label: "equals", value: "=" },
                    { label: "not equal to", value: "!=" },
                    { label: "less than", value: "<" },
                    { label: "greater than", value: ">" },
                    { label: "less or equal", value: "<=" },
                    { label: "greater or equal", value: ">=" }
                ];
                break;
            //Added below lines by Lakshya on 2021-12-22 to resolve 00030333
            /*CHANGES: START*/
            case "LOCATION":
            case "TIME":
                options = [
                    { label: "equals", value: "=" },
                    { label: "not equal to", value: "!=" },
                    { label: "starts with", value: "like" },
                    { label: "less than", value: "<" },
                    { label: "greater than", value: ">" },
                    { label: "less or equal", value: "<=" },
                    { label: "greater or equal", value: ">=" },
                    { label: "contains", value: "contains" },
                    { label: "does not contain", value: "doesnotcontain" },
                    { label: "excludes", value: "excludes" },
                    { label: "includes", value: "includes" }
                ];
                break;
            /*CHANGES: END*/
            //Covers PHONE, PICKLIST, TEXT, TEXT AREA, URL
            default:
                options = [
                    { label: "equals", value: "=" },
                    { label: "not equal to", value: "!=" },
                    { label: "starts with", value: "like" },
                    { label: "less than", value: "<" },
                    { label: "greater than", value: ">" },
                    { label: "less or equal", value: "<=" },
                    { label: "greater or equal", value: ">=" },
                    { label: "contains", value: "contains" },
                    { label: "does not contain", value: "doesnotcontain" }
                ];
                break;
        }
    }

    curData.filterOptions = options;
    return curData;
}