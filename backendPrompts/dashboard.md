here are notes you should know 

Reports


GET
/api/Reports/daily


Parameters
Try it out
No parameters

Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": {
    "totalBookings": 0,
    "totalRevenue": 0,
    "averageBookingValue": 0,
    "topTrips": [
      {
        "tripTitle": "string",
        "bookingCount": 0,
        "revenue": 0
      }
    ]
  }
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": "string"
}
No links

GET
/api/Reports/monthly


Parameters
Try it out
No parameters

Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": {
    "totalBookings": 0,
    "totalRevenue": 0,
    "averageBookingValue": 0,
    "topTrips": [
      {
        "tripTitle": "string",
        "bookingCount": 0,
        "revenue": 0
      }
    ]
  }
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": "string"
}
No links

GET
/api/Reports/yearly


Parameters
Try it out
No parameters

Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": {
    "totalBookings": 0,
    "totalRevenue": 0,
    "averageBookingValue": 0,
    "topTrips": [
      {
        "tripTitle": "string",
        "bookingCount": 0,
        "revenue": 0
      }
    ]
  }
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": "string"
}
No links

POST
/api/Reports/custom


Parameters
Try it out
No parameters

Request body

application/json
Example Value
Schema
{
  "startDate": "2026-12-03T12:48:02.488Z",
  "endDate": "2026-12-03T12:48:02.488Z",
  "topTripsCount": 0,
  "includeBreakdown": true
}
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": {
    "startDate": "2026-12-03T12:48:02.489Z",
    "endDate": "2026-12-03T12:48:02.489Z",
    "totalBookings": 0,
    "totalRevenue": 0,
    "averageBookingValue": 0,
    "bookingTypeBreakdown": [
      {
        "bookingType": "string",
        "totalBookings": 0,
        "totalRevenue": 0,
        "averageBookingValue": 0,
        "bookingPercentage": 0,
        "revenuePercentage": 0
      }
    ],
    "topTrips": [
      {
        "tripTitle": "string",
        "bookingCount": 0,
        "revenue": 0
      }
    ],
    "pendingBookings": 0,
    "confirmedBookings": 0,
    "finishedBookings": 0,
    "cancelledBookings": 0
  }
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": "string"
}
No links

GET
/api/Reports/custom


Parameters
Try it out
Name	Description
startDate
string($date-time)
(query)
startDate
endDate
string($date-time)
(query)
endDate
topTripsCount
integer($int32)
(query)
Default value : 5

5
includeBreakdown
boolean
(query)
Default value : false


false
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": {
    "startDate": "2026-12-03T12:48:02.495Z",
    "endDate": "2026-12-03T12:48:02.495Z",
    "totalBookings": 0,
    "totalRevenue": 0,
    "averageBookingValue": 0,
    "bookingTypeBreakdown": [
      {
        "bookingType": "string",
        "totalBookings": 0,
        "totalRevenue": 0,
        "averageBookingValue": 0,
        "bookingPercentage": 0,
        "revenuePercentage": 0
      }
    ],
    "topTrips": [
      {
        "tripTitle": "string",
        "bookingCount": 0,
        "revenue": 0
      }
    ],
    "pendingBookings": 0,
    "confirmedBookings": 0,
    "finishedBookings": 0,
    "cancelledBookings": 0
  }
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": "string"
}
No links

GET
/api/Reports/revenue-breakdown


Parameters
Try it out
Name	Description
startDate
string($date-time)
(query)
startDate
endDate
string($date-time)
(query)
endDate
Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": {
    "tripBookingRevenue": 0,
    "hotelBookingRevenue": 0,
    "divingCourseRevenue": 0,
    "transferBookingRevenue": 0,
    "additionalServicesRevenue": 0,
    "totalRevenue": 0
  }
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": "string"
}
No links

GET
/api/Reports/daily/detailed


Parameters
Try it out
No parameters

Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": {
    "startDate": "2026-12-03T12:48:02.502Z",
    "endDate": "2026-12-03T12:48:02.502Z",
    "totalBookings": 0,
    "totalRevenue": 0,
    "averageBookingValue": 0,
    "bookingTypeBreakdown": [
      {
        "bookingType": "string",
        "totalBookings": 0,
        "totalRevenue": 0,
        "averageBookingValue": 0,
        "bookingPercentage": 0,
        "revenuePercentage": 0
      }
    ],
    "topTrips": [
      {
        "tripTitle": "string",
        "bookingCount": 0,
        "revenue": 0
      }
    ],
    "pendingBookings": 0,
    "confirmedBookings": 0,
    "finishedBookings": 0,
    "cancelledBookings": 0
  }
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": "string"
}
No links

GET
/api/Reports/monthly/detailed


Parameters
Try it out
No parameters

Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": {
    "startDate": "2026-12-03T12:48:02.506Z",
    "endDate": "2026-12-03T12:48:02.506Z",
    "totalBookings": 0,
    "totalRevenue": 0,
    "averageBookingValue": 0,
    "bookingTypeBreakdown": [
      {
        "bookingType": "string",
        "totalBookings": 0,
        "totalRevenue": 0,
        "averageBookingValue": 0,
        "bookingPercentage": 0,
        "revenuePercentage": 0
      }
    ],
    "topTrips": [
      {
        "tripTitle": "string",
        "bookingCount": 0,
        "revenue": 0
      }
    ],
    "pendingBookings": 0,
    "confirmedBookings": 0,
    "finishedBookings": 0,
    "cancelledBookings": 0
  }
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": "string"
}
No links

GET
/api/Reports/yearly/detailed


Parameters
Try it out
No parameters

Responses
Code	Description	Links
200	
OK

Media type

text/plain
Controls Accept header.
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": {
    "startDate": "2026-12-03T12:48:02.510Z",
    "endDate": "2026-12-03T12:48:02.510Z",
    "totalBookings": 0,
    "totalRevenue": 0,
    "averageBookingValue": 0,
    "bookingTypeBreakdown": [
      {
        "bookingType": "string",
        "totalBookings": 0,
        "totalRevenue": 0,
        "averageBookingValue": 0,
        "bookingPercentage": 0,
        "revenuePercentage": 0
      }
    ],
    "topTrips": [
      {
        "tripTitle": "string",
        "bookingCount": 0,
        "revenue": 0
      }
    ],
    "pendingBookings": 0,
    "confirmedBookings": 0,
    "finishedBookings": 0,
    "cancelledBookings": 0
  }
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "success": true,
  "message": "string",
  "data": "string"
}