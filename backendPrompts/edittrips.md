here are notes you should know 


##FAQ:

POST
/api/trips/{tripId}/faqs


Parameters
Try it out
Name	Description
tripId *
integer($int32)
(path)
tripId
Accept-Language
string
(header)
Default value : en

en
Request body

application/json
Example Value
Schema
{
  "question": {
    "en": "string",
    "fr": "string",
    "ru": "string",
    "ro": "string",
    "it": "string"
  },
  "answer": {
    "en": "string",
    "fr": "string",
    "ru": "string",
    "ro": "string",
    "it": "string"
  }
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
    "id": 0,
    "question": "string",
    "answer": "string",
    "createdAt": "2026-12-03T11:13:02.747Z",
    "updatedAt": "2026-12-03T11:13:02.747Z"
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
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

GET
/api/trips/{tripId}/faqs


Parameters
Try it out
Name	Description
tripId *
integer($int32)
(path)
tripId
Accept-Language
string
(header)
Default value : en

en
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
  "data": [
    {
      "id": 0,
      "question": "string",
      "answer": "string",
      "createdAt": "2026-12-03T11:13:02.765Z",
      "updatedAt": "2026-12-03T11:13:02.765Z"
    }
  ]
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

PUT
/api/trips/faqs/{id}


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
Accept-Language
string
(header)
Default value : en

en
Request body

application/json
Example Value
Schema
{
  "id": 0,
  "question": {
    "en": "string",
    "fr": "string",
    "ru": "string",
    "ro": "string",
    "it": "string"
  },
  "answer": {
    "en": "string",
    "fr": "string",
    "ru": "string",
    "ro": "string",
    "it": "string"
  }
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
    "id": 0,
    "question": "string",
    "answer": "string",
    "createdAt": "2026-12-03T11:13:02.792Z",
    "updatedAt": "2026-12-03T11:13:02.792Z"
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
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

DELETE
/api/trips/faqs/{id}


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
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
  "data": "string"
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

GET
/api/trips/faqs/{id}


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
Accept-Language
string
(header)
Default value : en

en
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
    "id": 0,
    "question": "string",
    "answer": "string",
    "createdAt": "2026-12-03T11:13:02.805Z",
    "updatedAt": "2026-12-03T11:13:02.805Z"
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
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}


trip-edit:
GET
/api/Trips


Parameters
Try it out
Name	Description
PageNumber
integer($int32)
(query)
PageNumber
PageSize
integer($int32)
(query)
PageSize
MinPrice
number($double)
(query)
MinPrice
MaxPrice
number($double)
(query)
MaxPrice
TypeId
integer($int32)
(query)
TypeId
DestinationId
integer($int32)
(query)
DestinationId
SearchItem
string
(query)
SearchItem
Category
integer($int32)
(query)
Category
includeInactive
boolean
(query)
Default value : false


false
Accept-Language
string
(header)
Default value : en

en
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
  "data": [
    {
      "id": 0,
      "markerID": "string",
      "destinationInfo": {
        "id": 0,
        "name": "string",
        "imageUrl": "string",
        "isFeatured": true
      },
      "destination": "string",
      "name": "string",
      "description": "string",
      "timeFrom": "string",
      "durationValue": 0,
      "durationTypeName": "string",
      "adultPrice": 0,
      "childPrice": 0,
      "infPrice": 0,
      "currencyName": "string",
      "categoryName": "string",
      "isActive": true,
      "tripTypeName": "string",
      "createdBy": "string",
      "createdAt": "2026-12-03T11:30:46.435Z",
      "highlights": [
        "string"
      ],
      "includes": [
        "string"
      ],
      "excludes": [
        "string"
      ],
      "whatToBring": [
        "string"
      ],
      "literally": [
        {
          "key": "string",
          "value": "string"
        }
      ],
      "availableDays": [
        "string"
      ],
      "images": [
        {
          "id": 0,
          "imageUrl": "string",
          "isPrimary": true
        }
      ]
    }
  ]
}
No links
400	
Bad Request

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

POST
/api/Trips


Parameters
Try it out
No parameters

Request body

application/json
Example Value
Schema
{
  "destinationId": 0,
  "name": {
    "en": "string",
    "fr": "string",
    "ru": "string",
    "ro": "string",
    "it": "string"
  },
  "description": {
    "en": "string",
    "fr": "string",
    "ru": "string",
    "ro": "string",
    "it": "string"
  },
  "timeFrom": "string",
  "durationValue": 0,
  "durationType": 0,
  "adultPrice": 0,
  "childPrice": 0,
  "infPrice": 0,
  "category": 0,
  "tripTypeId": 0,
  "highlights": [
    {
      "en": "string",
      "fr": "string",
      "ru": "string",
      "ro": "string",
      "it": "string"
    }
  ],
  "includes": [
    {
      "en": "string",
      "fr": "string",
      "ru": "string",
      "ro": "string",
      "it": "string"
    }
  ],
  "excludes": [
    {
      "en": "string",
      "fr": "string",
      "ru": "string",
      "ro": "string",
      "it": "string"
    }
  ],
  "whatToBring": [
    {
      "en": "string",
      "fr": "string",
      "ru": "string",
      "ro": "string",
      "it": "string"
    }
  ],
  "literally": [
    {
      "key": {
        "en": "string",
        "fr": "string",
        "ru": "string",
        "ro": "string",
        "it": "string"
      },
      "value": {
        "en": "string",
        "fr": "string",
        "ru": "string",
        "ro": "string",
        "it": "string"
      }
    }
  ],
  "availabilityDayNo": [
    0
  ]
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
    "id": 0,
    "markerID": "string",
    "destinationInfo": {
      "id": 0,
      "name": "string",
      "imageUrl": "string",
      "isFeatured": true
    },
    "destination": "string",
    "name": "string",
    "description": "string",
    "timeFrom": "string",
    "durationValue": 0,
    "durationTypeName": "string",
    "adultPrice": 0,
    "childPrice": 0,
    "infPrice": 0,
    "currencyName": "string",
    "categoryName": "string",
    "isActive": true,
    "tripTypeName": "string",
    "createdBy": "string",
    "createdAt": "2026-12-03T11:30:46.366Z",
    "highlights": [
      "string"
    ],
    "includes": [
      "string"
    ],
    "excludes": [
      "string"
    ],
    "whatToBring": [
      "string"
    ],
    "literally": [
      {
        "key": "string",
        "value": "string"
      }
    ],
    "availableDays": [
      "string"
    ],
    "images": [
      {
        "id": 0,
        "imageUrl": "string",
        "isPrimary": true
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
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

PUT
/api/Trips


Parameters
Try it out
No parameters

Request body

application/json
Example Value
Schema
{
  "id": 0,
  "destinationId": 0,
  "name": {
    "en": "string",
    "fr": "string",
    "ru": "string",
    "ro": "string",
    "it": "string"
  },
  "description": {
    "en": "string",
    "fr": "string",
    "ru": "string",
    "ro": "string",
    "it": "string"
  },
  "timeFrom": "string",
  "durationValue": 0,
  "durationType": 0,
  "adultPrice": 0,
  "childPrice": 0,
  "infPrice": 0,
  "category": 0,
  "tripTypeId": 0,
  "highlights": [
    {
      "en": "string",
      "fr": "string",
      "ru": "string",
      "ro": "string",
      "it": "string"
    }
  ],
  "includes": [
    {
      "en": "string",
      "fr": "string",
      "ru": "string",
      "ro": "string",
      "it": "string"
    }
  ],
  "excludes": [
    {
      "en": "string",
      "fr": "string",
      "ru": "string",
      "ro": "string",
      "it": "string"
    }
  ],
  "whatToBring": [
    {
      "en": "string",
      "fr": "string",
      "ru": "string",
      "ro": "string",
      "it": "string"
    }
  ],
  "literally": [
    {
      "key": {
        "en": "string",
        "fr": "string",
        "ru": "string",
        "ro": "string",
        "it": "string"
      },
      "value": {
        "en": "string",
        "fr": "string",
        "ru": "string",
        "ro": "string",
        "it": "string"
      }
    }
  ],
  "availabilityDayNo": [
    0
  ]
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
    "id": 0,
    "markerID": "string",
    "destinationInfo": {
      "id": 0,
      "name": "string",
      "imageUrl": "string",
      "isFeatured": true
    },
    "destination": "string",
    "name": "string",
    "description": "string",
    "timeFrom": "string",
    "durationValue": 0,
    "durationTypeName": "string",
    "adultPrice": 0,
    "childPrice": 0,
    "infPrice": 0,
    "currencyName": "string",
    "categoryName": "string",
    "isActive": true,
    "tripTypeName": "string",
    "createdBy": "string",
    "createdAt": "2026-12-03T11:30:46.372Z",
    "highlights": [
      "string"
    ],
    "includes": [
      "string"
    ],
    "excludes": [
      "string"
    ],
    "whatToBring": [
      "string"
    ],
    "literally": [
      {
        "key": "string",
        "value": "string"
      }
    ],
    "availableDays": [
      "string"
    ],
    "images": [
      {
        "id": 0,
        "imageUrl": "string",
        "isPrimary": true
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
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links

GET
/api/Trips/{id}


Parameters
Try it out
Name	Description
id *
integer($int32)
(path)
id
Accept-Language
string
(header)
Default value : en

en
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
    "id": 0,
    "markerID": "string",
    "destinationInfo": {
      "id": 0,
      "name": "string",
      "imageUrl": "string",
      "isFeatured": true
    },
    "destination": "string",
    "name": "string",
    "description": "string",
    "timeFrom": "string",
    "durationValue": 0,
    "durationTypeName": "string",
    "adultPrice": 0,
    "childPrice": 0,
    "infPrice": 0,
    "currencyName": "string",
    "categoryName": "string",
    "isActive": true,
    "tripTypeName": "string",
    "createdBy": "string",
    "createdAt": "2026-12-03T11:30:46.377Z",
    "highlights": [
      "string"
    ],
    "includes": [
      "string"
    ],
    "excludes": [
      "string"
    ],
    "whatToBring": [
      "string"
    ],
    "literally": [
      {
        "key": "string",
        "value": "string"
      }
    ],
    "availableDays": [
      "string"
    ],
    "images": [
      {
        "id": 0,
        "imageUrl": "string",
        "isPrimary": true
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
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
401	
Unauthorized

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}
No links
404	
Not Found

Media type

text/plain
Example Value
Schema
{
  "type": "string",
  "title": "string",
  "status": 0,
  "detail": "string",
  "instance": "string",
  "additionalProp1": "string",
  "additionalProp2": "string",
  "additionalProp3": "string"
}