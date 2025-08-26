---
# Back-end Didital Citezenship (Wa3i)
---

This is an Express REST API project developed using NodeJs and MongoDB.

## Table of Contents

- [Main Services](#main-services)
- [Technology stack](#technology-stack)
- [Used Packages](#used-packages)
- [Before Getting Started with project](#before-getting-started-with-project)
- [Getting Started with project](#getting-started-with-project)
- [API Endpoints](#api-endpoints)
- [Themes](#themes)
- [Users](#users)
- [TargetGroup](#target-group)
- [Event](#event)
- [AwarenessTool](#awareness-tool)
- [Guideline](#guideline)
- [Research](#research)
- [SafetyGuide](#safety-guide)
- [ImportantTopicGroup](#important-topic-group)
- [ImportantTopic](#important-topic)

## Main Services

- User Service: Responsible for managing the customers.
- Event Service:Responsible for managing the events available on website .This includes features like adding, updating, and deleting events, as well as managing events categories and attributes that is managed by editor or Admin.
- AwarenessTool Service:Responsible for managing the target group's awarenessTools and adding, updating, and deleting articles to it .
- Guideline Service:Responsible for managing the target group's guidelines and adding, updating, and deleting articles to it .
- ImportantTopicGroup Service: Responsible for managing the Important Topic Group .
- ImportantTopic Service:Responsible for managing the target group's important topics for secific Important Topic Group and adding, updating, and deleting articles to it .
- Research Service:Responsible for managing the researches and adding, updating, and deleting articles to it .
- SafetyGuide Service:Responsible for managing the safety guide and adding, updating, and deleting articles to it .
- TargetGroup Service:

## Technology stack

- NodeJS
- ExpressJS
- MongoDB

## Used Packages

- [Multer](https://www.npmjs.com/package/multer): For uploading files.
- [bcrypt](https://www.npmjs.com/package/bcrypt): For password hashing.
- [JWT](https://www.npmjs.com/package/jsonwebtoken): For token generation.
- [DotEnv](https://www.npmjs.com/package/dotenv): For managing environment variables.
- [joi](https://www.npmjs.com/package/joi): For data validation.
- [mongoose](https://www.npmjs.com/package/mongoose): For MongoDB object modeling.
- [nodemon](https://www.npmjs.com/package/nodemon): For automatic server restarts.

## Before Getting Started with project

- install nvm (node version mangement ) to use the specific version of node (v20.11.0)
- nvm install 20.11.0
- use nvm use 20

## Getting Started with project

- Clone to your local machine.
  `  git clone  https://github.com/HebaAli48/wa3iBackEnd.git`

- NPM install dependacies.
- Create .env file and add environment varibles.
- NPM start.

## API Endpoints:

## Users

### Get all users **(used by admin only)**

- #### GET /users/
- ```
  "req":{
  "header" : {
    "authorization" : --token--
    }
  }

  ```

### Get user data with token

- #### GET /users/:id/user-info
- the user will be retrieved with his data and his associated event that register in.
- ```
  "req":{
  "header" : {
    "authorization" : --token--
    }
  }
  ```
- ```
    "res":{
    "body" : {
      "message": "User is sucessfully retrieved",
      "user": {
          "_id": "",
          "first_name": "",
          "last_name": "",
          "mobile": "",
          "email": "",
          "role": "",
          "interests": [
              targetGroupsIds

          ],
          "targetGroup": "",
          "profilePic": "",
          "created_at": "",
          "updated_at": "",
          "events": [events that user register in],
          "id": ""
      }
  }
    }
  ```

### Create new user **(Register)**

- #### POST /users/
- ```
    "req":{
    "body" : {
       "first_name":"",
      "last_name":"",
      "mobile":"",
      "password":"",
      "confirmPassword":"",
      "email":"",
      "interests":[targetGroupsIds],
      "targetGroupType":""
  }
    }
  ```

### Login to site, get token

- #### POST /users/login
- the user will retrieve with his data ,his token and his associated event that register in.

- ```
  "req":{
  "body" : {
    "email" : "",
    "password" : "",
    }
  }
  ```
- ```
    "res":{
    "body" : {
      "message": "User [firstName] is  successfully logged in!",
      "user": {
          "_id": "",
          "first_name": "",
          "last_name": "",
          "mobile": "",
          "email": "",
          "role": "",
          "interests": [
              targetGroupsIds
          ],
          "targetGroupType": "",
          "profilePic": "",
          "created_at": "",

          "updated_at": "",
          "events": [
              events that user register in
          ],
          "id": ""
      },
      "token": ""
  }
    }
  ```

### Update user data

- #### PATCH /users/:id
- ```
  "req":{
  "header" : {
    "authorization" : --token--
    }
  }
  ```
- ```
    "res":{
    "body" : {
      "message": "Your Account has been Updated successfully",
      "updatedUser": {
          "_id": "",
          "first_name": "",
          "last_name": "",
          "mobile": "",
          "email": "",
          "role": "",
          "interests": [
             targetGroupsIds
          ],
          "targetGroupType": "",
          "profilePic": "",
          "created_at": "",
          "_v": 0,
          "updated_at": "",
          "id": ""
      }
  }
    }
  ```

### Upload user profile picture

- #### PATCH /users/:id/profilePic
- the response will be the uploaded image
- ```
  "req":{
  "header" : {
    "authorization" : --token--
    },
    "body":{
        "image":
    }
  }
  ```

### Change user password

- #### PATCH /users/:id/change_password
- ```
    "req":{
    "header" : {
      "authorization" : --token--
      },
    "body": {
     "currentPassword":"",
      "newPassword":"",
      "confirmPassword": ""
  }
    }
  ```
- ```
    "res":{
    "body" : {
      "message": "Password updated successfully!"
  }
    }
  ```

### Change user role, _(used by admin only)_

- #### PATCH /users/:id/change_role
- ```
    "req":{
    "header" : {
      "authorization" : --token--
      },
      "body":{
      "role":"editor"
  }
    }
  ```
- ```
    "res":{
   {
      "message": "User's role updated successfully!",
      "editedUser": {
          "_id": "",
          "first_name": "",
          "last_name": "",
          "mobile": "",
          "email": "",
          "role": "editor",
          "interests": [
              targetGroupsIds
          ],
          "targetGroupType": "",
          "profilePic": "",
          "created_at": "",

          "updated_at": "",
          "id": ""
      }
  }
    }

  ```

### Delete user , _(used by admin only)_

- #### Delete /users/:id
- the admin will delete the user and his id in the events that register in.
- ```
    "req":{
    "header" : {
      "authorization" : --token--
      }

    }
  ```

- ```
      "res":{
     {
      "message": "User deleted successfully and related events that registered in!"
  }
      }
  ```

## TargetGroup

### Get all target groups

- #### GET /target-groups

  - ```
              "res":{


            "message": "Target groups are sucessfully retrieved",
            "targetGroups":[]

              }

    ```

### Get target group by id

- #### GET /target-groups/:id

  - ```
                "res":

              {
              "message": "Target group ${id} is successfully retrieved",
    "targetGroup":{}
          }




    ```

### Get latest two events

- #### Post /target-groups/latest
- ```
    "req":{
      "body":{
        "targetGroupId":""
      }
    }
  ```

  - ```
            "res":
          {
          "message": "Latest two events for target group ${targetGroupId} are found",
          "latestTwoEvents":[]
            }

    ```

### Create new target group _(used by editor only)_

- #### Post /target-groups
- ```
    "req":{
      "header" : {
      "authorization" : --token--
      },
      "body":{
        "type":
      }
    }
  ```

  - ```
            "res":
          {
          "message": "Target group created successfully!",
          "createdTargetGroup":{}
            }
    ```

### Delete target group by id _(used by editor only)_

- #### Delete /target-groups/:id
- ```
    "req":{
      "header" : {
      "authorization" : --token--
      }
    }
  ```

- ```
    "res":{
          "message": "Target Group Is Deleted Successfully",
          "deletedTargetGroup":{}
    }
  ```

## Event

### Get all events

- #### GET /events
- any one can view all events

- ```
      "res":{
    "message": "Events are sucessfully get",
    "events": [
        {
            "_id": "",
            "title": "",
            "description": "",
            "targetGroupType": [
            ],
            "registeredUsersId": [],
            "category": "training",
            "eventImages": [
            ],
            "status": "",
            "created_at": "",
            "registerStart_at": "",
            "registerEnd_at": "",
            "eventStart_at": "",
            "eventEnd_at": "",
            "__v": 0,
            "updated_at": ""
        },]
      }
  ```

### Get secific event by id _(must register in the website first)_

- #### GET /events/:id
- just web registered users who allowed to get event by its id
- ```
  "req":{
  "header" : {
    "authorization" : --token--
    }
  }
  ```
- ```
      "res":{
    "message": "Event ${id} is successfully retrieved",
    "event": {
        "_id": "",
        "title": "",
        "description": "",
        "targetGroupType": [
            ""
        ],
        "registeredUsersId": [],
        "category": "",
        "eventImages": [
            ""
        ],
        "status": "",
        "created_at": "",
        "registerStart_at": "",
        "registerEnd_at": "",
        "eventStart_at": "",
        "eventEnd_at": "",
        "updated_at": ""
    }
      }
  ```

### Create new event _(used by editor only)_

- the event created with soon status as default .
- take care from dates it must match this format => Wed Mar 06 2024 13:35:01 GMT+0200 (Eastern European Standard Time) .
- event category is one of ("workShop","webinar","seminar","conference","training","competition")
- the path which store uploaded attachment is uploads/event/[eventCategory].
- the uploaded files will have only name with thier eventCategory like (training-1709115873837-140993699)

- #### Post /events
- ```
      "req":{

          "header" : {
      "authorization" : --token--
      },
      "body" : {
         "title":"",
        "description":"",
        "category":"",
        "status":"",
        "targetGroupType":[targetGroupsIds],
        "registerStart_at":"",
        "registerEnd_at":"",
        "eventStart_at":"",
        "eventEnd_at":"",
  "eventImages":[array of event attachment]

    }
      }
  ```

- ```
      "res":{
     {
    "message": "Event created successfully!",
    "createdEvent": {
        "title": "",
        "description": "",
        "targetGroupType": [targetGroupsIds],
        "registeredUsersId": [],
        "category": "",
        "eventImages": [
        ],
        "status": "soon",
        "created_at": "",
        "registerStart_at": "",
        "registerEnd_at": "",
        "eventStart_at": "",
        "eventEnd_at": "",
        "_id": "",

    }
     }
      }
  ```

### Edit event info by id _(used by editor only)_

- when change event Category the file will rename with the new one , and moved to the new path (in the folder of new event Category)

- #### Patch /events
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        }
        }
  ```

  - ```
          "res":
         {
        {
        "message": "Event  has been Updated successfully",
        "updatedEvent": {
            "_id": "",
            "title": "",
            "description": "",
            "targetGroupType": [targetGroupsIds],
            "registeredUsersId": [],
            "category": "",
            "eventImages": [
            ],
            "status": "",
            "created_at": "",
            "registerStart_at": "",
            "registerEnd_at": "",
            "eventStart_at": "",
            "eventEnd_at": "",
            "updated_at": ""
        }
    }

          }
    ```

### Delete event by id _(used by editor only)_

- the associated files will also deleted with its event
- #### Delete /events/:id
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        }
        }
  ```

  - ```
          "res":{

        {
        "message": "Event and associated files have been deleted successfully",
        "deletedEvent": {
            "_id": "",
            "title": "",
            "description": "",
            "targetGroupType": [targetGroupsIds],
            "registeredUsersId": [],
            "category": "",
            "eventImages": [
            ],
            "status": "",
            "created_at": "",
            "registerStart_at": "",
            "registerEnd_at": "",
            "eventStart_at": "",
            "eventEnd_at": "",
            "updated_at": ""
        }
    }
          }

    ```

### Add to event images by id _(used by editor only)_

- the new attachment will also uploaded in same folder

- #### patch /events/:id/add-image
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        },
        "body":{
            "additionImages":[array of attachments images]
        }
        }
  ```

  - ```
          "res":{

        {
        "message": "Event Images have been Updated successfully",
        "updatedEvent": {
            "_id": "",
            "title": "",
            "description": "",
            "targetGroupType": [targetGroupsIds],
            "registeredUsersId": [],
            "category": "",
            "eventImages": [old images + new images ],
            "status": "",
            "created_at": "",
            "registerStart_at": "",
            "registerEnd_at": "",
            "eventStart_at": "",
            "eventEnd_at": "",
            "updated_at": ""
        }
    }
          }

    ```

### Delete from event images by id _(used by editor only)_

- #### Delete /events/:id/delete-image
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        }
        "body":{
    "deleted_path":   "path to the required image which would be deleted"
       }
        }
  ```

  - ```
          "res":{

        {
        "message": "image ${fileName}  has been deleted successfully",
        "updatedEvent": {
            "_id": "",
            "title": "",
            "description": "",
            "targetGroupType": [targetGroupsIds],
            "registeredUsersId": [],
            "category": "",
            "eventImages": [old images + new images ],
            "status": "",
            "created_at": "",
            "registerStart_at": "",
            "registerEnd_at": "",
            "eventStart_at": "",
            "eventEnd_at": "",
            "updated_at": ""
        }
    }
          }

    ```

### Get latest three events

- #### Post /events/latest

  - ```
          "res":{

        {
        "message": "Latest Three events  are successfully retrieved",
        "events":
    }
          }

    ```

### Get events by category type

- the events will retrieved from newest to oldest according to created_at

- #### Post /events/latest
- ```
  "req":{
  "body" : {
    "categoryType" : ""
    }
  }
  ```

  - ```
          "res":{

        {
        "message": "Events of ${categoryType} are successfully found",
        "events":
    }
          }
    ```

### Register in specific event _(must register in the website first)_

- #### patch /events/:id/register
- ```
    "req":{
      "header" : {
      "authorization" : --token--
      }
    }
  ```

  - ````
              "res":{

            {
            "message": "User ${req.user.first_name} registered successfully in event ${id}",
            "updatedEvent":{}
        }
              }

        ```
    ````

### Check user register in specific event or not

- #### GET /events/:id/check-register
- ```
    "req":{
      "header" : {
      "authorization" : --token--
      }
    }
  ```

  If user is not registered

  - ```
            "res":{
          "message": "User ${req.user.first_name} didn't register in event ${id}",
            }
    ```
    If user is registered

- ```
    "res":{
          "message": "You are already registered in this event",
          "status":"400"
    }
  ```

## AwarenessTool

### Get all awareness tools

- #### Get /awareness-tools
  - ```
          "res":
        {
        "message": "Awareness tools are sucessfully retrieved",
        "awarenessTools": []
          }
    ```

### Get awareness tool by id

- #### Get /awareness-tools/:id
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        }
        }
  ```

  - ```
          "res":{
        "message": "Awareness tool ${id} is successfully retrieved",
         "awarenessTool":{
        "_id": "",
        "title": "",
        "file": "",
        "image": "",
        "targetGroupType": "",
        "videoLink": "",
        "description": "",
        "created_at": "",
    }
          }
    ```

### Get awareness tool by target group

- #### Post /awareness-tools/target-group
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        },
        "body":{
          "targetGroupId":""

        }
        }
  ```

  - ```
          "res":{
        "message": "Awareness Tools of ${targetGroupId} are successfully found",
         "awarenessTools":{
        "_id": "",
        "title": "",
        "file": "",
        "image": "",
        "targetGroupType": "",
        "videoLink": "",
        "description": "",
        "created_at": "",
    }
          }
    ```

### Create new awareness tool _(used by editor only)_

- #### Post /awareness-tools
- ```
          "req":{

              "header" : {
          "authorization" : --token--
          },
          "body":{
          "title": "",
          "file": "",
          "image": "",
          "targetGroupType": "",
          "videoLink": "",
          "description": "",
          }
          }
  ```

  - ````
              "res":{
        "message": "Awareness Tool  created successfully!",
        "createdAwarenessTool": {
            "title": "",
            "file": "",
            "image": "",
            "targetGroupType": "",
            "videoLink": "",
            "description": "",
            "created_at": "",
            "_id": "",
        }
    }
        ```
    ````

### Edit awareness tool info by id _(used by editor only)_

- #### Patch /awareness-tools/:id
- ```
          "req":{

              "header" : {
          "authorization" : --token--
          },
          "body":{
          }
          }
  ```

  - ````
              "res":{
        "message": "Awareness Tool has been updated successfully",
        "updatedAwarenessTool": {
            "title": "",
            "file": "",
            "image": "",
            "targetGroupType": "",
            "videoLink": "",
            "description": "",
            "created_at": "",
            "_id": "",
        }
    }
        ```
    ````

### Edit awareness tool file by id _(used by editor only)_

- #### Patch /awareness-tools/:id/change-file
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        },
        "body":{
          "newFile":""

        }
        }
  ```

  - ```
          "res":{
        "message": "Awareness Tool File has been updated successfully",
         "updatedAwarenessTool":{
        "_id": "",
        "title": "",
        "file": "",
        "image": "",
        "targetGroupType": "",
        "videoLink": "",
        "description": "",
        "created_at": "",
    }
          }
    ```

### Edit awareness tool image by id _(used by editor only)_

- #### Patch /awareness-tools/:id/change-image
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        },
        "body":{
          "newImage":""

        }
        }
  ```

  - ```
          "res":{
        "message": "Awareness Tool File has been updated successfully",
         "updatedAwarenessTool":{
        "_id": "",
        "title": "",
        "file": "",
        "image": "",
        "targetGroupType": "",
        "videoLink": "",
        "description": "",
        "created_at": "",
    }
          }
    ```

### Delete awareness tool by id _(used by editor only)_

- #### Delete /awareness-tools/:id
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        },
        }
  ```

  - ```
          "res":{
        "message": "Awareness Tool and associated files have been deleted successfully",
         "deletedAwarenessTool":{
        "_id": "",
        "title": "",
        "file": "",
        "image": "",
        "targetGroupType": "",
        "videoLink": "",
        "description": "",
        "created_at": "",
    }
          }
    ```

## Guideline

### Get all guidelines

- #### Get /guidelines
  - ```
          "res":
        {
        "message": "Guidelines are sucessfully retrieved",
        "guidelines": []
          }
    ```

### Get guideline by id

- #### Get /guidelines/:id
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        }
        }
  ```

  - ```
          "res":{
        "message": "Guideline ${id} is successfully retrieved",
         "guideline":{
        "_id": "",
        "title": "",
        "file": "",
        "image": "",
        "targetGroupType": "",
        "videoLink": "",
        "description": "",
        "created_at": "",
    }
          }
    ```

### Get guidelines by target group

- #### Post /guidelines/target-group
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        },
        "body":{
          "targetGroupId":""

        }
        }
  ```

  - ```
          "res":{
        "message": "Guidelines of ${targetGroupId} are successfully found",
         "guidelines":{
        "_id": "",
        "title": "",
        "file": "",
        "image": "",
        "targetGroupType": "",
        "videoLink": "",
        "description": "",
        "created_at": "",
    }
          }
    ```

### Create new guideline _(used by editor only)_

- #### Post /guidelines
- ```
          "req":{

              "header" : {
          "authorization" : --token--
          },
          "body":{
          "title": "",
          "file": "",
          "image": "",
          "targetGroupType": "",
          "videoLink": "",
          "description": "",
          }
          }
  ```

  - ````
              "res":{
        "message": "guideline  created successfully!",
        "createdGuideline": {
            "title": "",
            "file": "",
            "image": "",
            "targetGroupType": "",
            "videoLink": "",
            "description": "",
            "created_at": "",
            "_id": "",
        }
    }
        ```
    ````

### Edit guideline info by id _(used by editor only)_

- #### Patch /guidelines/:id
- ```
          "req":{

              "header" : {
          "authorization" : --token--
          },
          "body":{
          }
          }
  ```

  - ````
              "res":{
        "message": "Guideline  has been updated successfully",
        "updatedGuideline": {
            "title": "",
            "file": "",
            "image": "",
            "targetGroupType": "",
            "videoLink": "",
            "description": "",
            "created_at": "",
            "_id": "",
        }
    }
        ```
    ````

### Edit guideline file by id _(used by editor only)_

- #### Patch /guidelines/:id/change-file
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        },
        "body":{
          "newFile":""

        }
        }
  ```

  - ```
          "res":{
        "message": "GuideLine File has been updated successfully",
         "updatedGuideline":{
        "_id": "",
        "title": "",
        "file": "",
        "image": "",
        "targetGroupType": "",
        "videoLink": "",
        "description": "",
        "created_at": "",
    }
          }
    ```

### Edit guideline image by id _(used by editor only)_

- #### Patch /guidelines/:id/change-image
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        },
        "body":{
          "newImage":""

        }
        }
  ```

  - ```
          "res":{
        "message": "Guideline Image has been updated successfully",
         "updatedGuideline":{
        "_id": "",
        "title": "",
        "file": "",
        "image": "",
        "targetGroupType": "",
        "videoLink": "",
        "description": "",
        "created_at": "",
    }
          }
    ```

### Delete guideline by id _(used by editor only)_

- #### Delete /guidelines/:id
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        },
        }
  ```

  - ```
          "res":{
        "message": "Guideline and associated files have been deleted successfully",
         "deletedGuideline":{
        "_id": "",
        "title": "",
        "file": "",
        "image": "",
        "targetGroupType": "",
        "videoLink": "",
        "description": "",
        "created_at": "",
    }
          }
    ```

## Research

### Get all researches

- #### Get /researches
  - ```
          "res":
        {
        "message": "Researches are sucessfully retrieved",
        "researches": []
          }
    ```

### Get research by id

- #### Get /researches/:id
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        }
        }
  ```

  - ```
          "res":{
        "message": "Research ${id} is successfully retrieved",
         "research":{
        "_id": "",
        "title": "",
        "file": "",
        "image": "",
        "targetGroupType": "",
        "videoLink": "",
        "description": "",
        "created_at": "",
    }
          }
    ```

### Get researches by target group

- #### Post /researches/target-group
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        },
        "body":{
          "targetGroupId":""

        }
        }
  ```

  - ```
          "res":{
        "message": "researches of ${targetGroupId} are successfully found",
         "researches":{
        "_id": "",
        "title": "",
        "file": "",
        "image": "",
        "targetGroupType": "",
        "videoLink": "",
        "description": "",
        "created_at": "",
    }
          }
    ```

### Create new research _(used by editor only)_

- #### Post /researches
- ```
          "req":{

              "header" : {
          "authorization" : --token--
          },
          "body":{
          "title": "",
          "file": "",
          "image": "",
          "targetGroupType": "",
          "videoLink": "",
          "description": "",
          }
          }
  ```

  - ```
              "res":{
        "message": "research created successfully!",
        "createdResearch": {
            "title": "",
            "file": "",
            "image": "",
            "targetGroupType": "",
            "videoLink": "",
            "description": "",
            "created_at": "",
            "_id": "",
        }
    }

    ```

### Edit research info by id _(used by editor only)_

- #### Patch /researches/:id
- ```
          "req":{

              "header" : {
          "authorization" : --token--
          },
          "body":{
          }
          }
  ```

  - ````
              "res":{
        "message": "Researches  has been updated successfully",
        "updatedResearch": {
            "title": "",
            "file": "",
            "image": "",
            "targetGroupType": "",
            "videoLink": "",
            "description": "",
            "created_at": "",
            "_id": "",
        }
    }
        ```
    ````

### Edit research file by id _(used by editor only)_

- #### Patch /researches/:id/change-file
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        },
        "body":{
          "newFile":""

        }
        }
  ```

  - ```
          "res":{
        "message": "research  File has been updated successfully",
         "updatedResearch":{
        "_id": "",
        "title": "",
        "file": "",
        "image": "",
        "targetGroupType": "",
        "videoLink": "",
        "description": "",
        "created_at": "",
    }
          }
    ```

### Edit research image by id _(used by editor only)_

- #### Patch /researches/:id/change-image
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        },
        "body":{
          "newImage":""

        }
        }
  ```

  - ```
          "res":{
        "message": "Research Image has been updated successfully",
         "updatedResearch":{
        "_id": "",
        "title": "",
        "file": "",
        "image": "",
        "targetGroupType": "",
        "videoLink": "",
        "description": "",
        "created_at": "",
    }
          }
    ```

### Delete research by id _(used by editor only)_

- #### Delete /researches/:id
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        },
        }
  ```

  - ```
          "res":{
        "message": "research and associated files have been deleted successfully",
         "deletedResearch":{
        "_id": "",
        "title": "",
        "file": "",
        "image": "",
        "targetGroupType": "",
        "videoLink": "",
        "description": "",
        "created_at": "",
    }
          }
    ```

## SafetyGuide

### Get all safety guides

- #### Get /safety-guides
  - ```
          "res":
        {
        "message": "Safety Guides are sucessfully retrieved",
        "safetyGuides": []
          }
    ```

### Get safety guide by id

- #### Get /safety-guides/:id
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        }
        }
  ```

  - ```
          "res":{
        "message": "Safety Guide ${id} is successfully retrieved",
         "safetyGuide":{
        "_id": "",
        "title": "",
        "file": "",
        "image": "",
        "targetGroupType": "",
        "videoLink": "",
        "description": "",
        "created_at": "",
    }
          }
    ```

### Get safety guides by type

- #### Post /safety-guides/type
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        },
        "body":{
          "safetyGuidetype":""

        }
        }
  ```

  - ```
          "res":{
        "message": "safety Guides  of ${safetyGuidetype} are successfully found",
         "safetyGuide":{
        "_id": "",
        "title": "",
        "file": "",
        "image": "",
        "targetGroupType": "",
        "videoLink": "",
        "description": "",
        "created_at": "",
    }
          }
    ```

### Create new safety guide _(used by editor only)_

- #### Post /safety-guides
- ```
            "req":{

                "header" : {
            "authorization" : --token--
            },
            "body":{
          "name": "",
          "logo": "",
          "description": "",
          "definationTopic": "",
          "title": "",
          "titleTopic": "",
          "type": "",
            }
            }
  ```

  - ```
                  "res":{
        "message": "Safety Guide  created successfully!",
        "createdSafetyGuide": {
            "name": "",
            "safetyGuideLogo": "",
            "description": "",
            "definationTopic": "",
            "title": "",
            "titleTopic": "",
            "type": "",
            "created_at": "",
            "_id": "",
        }
    }
    ```

### Edit safety guide info by id _(used by editor only)_

- #### Patch /safety-guides/:id
- ```
          "req":{

              "header" : {
          "authorization" : --token--
          },
          "body":{
          }
          }
  ```

  - ````
              "res":{
        "message": "Safety Guide  has been updated successfully",
        "updatedSafetyGuide": {
            "name": "",
        "logo": "",
        "description": "",
        "definationTopic": "",
        "title": "",
        "titleTopic": "",
        "type": "",
        "created_at": "",
        "_id": "",
        }
    }
        ```
    ````

### Edit safety guide Logo by id _(used by editor only)_

- #### Patch /safety-guides/:id/logo
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        },
        "body":{
          "safetyGuideLogo":""

        }
        }
  ```

  - ```
          "res":{
        "message": "Safety Guide Logo has been updated successfully",
        "updatedSafetyGuide": {
            "name": "",
        "logo": "",
        "description": "",
        "definationTopic": "",
        "title": "",
        "titleTopic": "",
        "type": "",
        "created_at": "",
        "_id": "",
        }
          }
    ```

### Delete safety guide by id _(used by editor only)_

- #### Delete /safety-guides/:id
- ```
        "req":{

            "header" : {
        "authorization" : --token--
        },
        }
  ```

  - ```
          "res":{
        "message": "Safety Guide and associated files have been deleted successfully",
         "deletedSafetyGuide":{
           "name": "",
        "logo": "",
        "description": "",
        "definationTopic": "",
        "title": "",
        "titleTopic": "",
        "type": "",
        "created_at": "",
        "_id": "",
    }
          }
    ```

## ImportantTopicGroup

### Get All important topic groups

- #### Get /important-topic-groups

  - ```
                  "res":{
        "message": "Important Topics groups are sucessfully retrieved",
        "importantTopicsGroups":[ {
            "_id": "",
            "category": "",
            "description": "",
            "name": "",
            "LogoImage": "",
        },
        ]

    }
    ```

  ```

  ```

### Get important topic group by id

- #### Get /important-topic-groups/:id
- ```
            "req":{

                "header" : {
            "authorization" : --token--
            }            }
  ```

````

- ```
                  "res":{
        "message": "Important Topic Group ${id} is successfully retrieved",
        "importantTopicGroup":{
          "_id": "",
            "category": "",
            "description": "",
            "name": "",
            "LogoImage": "",
        }
    }
````

### Get important topic group by category

- #### Post /important-topic-groups/category
- ```
            "req":{
                "header" : {
            "authorization" : --token--
            },
            "body":{
          "categoryType": "",
            }
            }
  ```

````

- ```
            "res":{
    "message": "Important Topic Group in category ${categoryType} is successfully retrieved",
    "importantTopicGroup": [
        {
            "_id": "",
            "category": "",
            "description": "",
            "name": "",
            "LogoImage": "",
            "created_at": "",
        },
    ]
    }
````

### Get important topic groups by category and target group

- #### Post /important-topic-groups/category-target-group
- ```
                "req":{
                    "header" : {
                "authorization" : --token--
                },
                "body":{
              "categoryType": "",
              "targetGroup":""
                }
                }
  ```

  - `````
                "res":{
    {
        "message": "Important topics of category ${categoryType} and target group ${targetGroup} are found",
        "importantTopics": [
            {
                "_id": "",
                "category": "",
                "description": "",
                "name": "",
                "LogoImage": "",
                "created_at": "",
                "__v": 0
            },

        ]
    }        }
            ```
        ````
    `````

### Create new important topic group _(used by editor only)_

- #### Post /important-topic-groups
- ```
            "req":{
                "header" : {
            "authorization" : --token--
            },
            "body":{
           "category": "",
            "description": "",
            "name": "",
            "LogoImage": "",
            }
            }
  ```

````

- ```
                "res":{
    "message": "Important topic group created successfully!",
    "createdImportantTopicGroup": {
        "category": "",
        "description": "",
        "name": "",
        "LogoImage": "",
        "created_at": "",
        "_id": "",
    }

    }
````

### Edit iImportant topic group info _(used by editor only)_

- #### Patch /important-topic-groups/:id
- ```
            "req":{
                "header" : {
            "authorization" : --token--
            },
            "body":{
            }
            }
  ```
  - ```
            "res":{
        "message": "Important topic group has been updated successfully",
        "updatedImportantTopicGroup": {
        "category": "",
        "description": "",
        "name": "",
        "LogoImage": "",
        "created_at": "",
        "updated_at": "",
        "_id": "",
        }
    }
    ```

### Edit important topic group logo _(used by editor only)_

- #### Patch /important-topic-groups/:id/logo
- ```
            "req":{

                "header" : {
            "authorization" : --token--
            },
            "body":{
          "logoImage": "",
            }
            }
  ```

  - ```
                  "res":{
        "message": "Important topic group Logo has been updated successfully",
        "updatedImportantTopicGroup": {
        "category": "",
        "description": "",
        "name": "",
        "LogoImage": "",
        "created_at": "",
        "updated_at": "",
        "_id": "",
        }
    }
    ```

### Delete important topic group by id _(used by editor only)_

- #### Delete /important-topic-groups/:id
- ```
            "req":{

                "header" : {
            "authorization" : --token--
            },

            }
  ```

  - ```
                  "res":{
        "message": "Important topic group and associated files have been deleted successfully",
        "deletedImportantTopicGroup": {
        "category": "",
        "description": "",
        "name": "",
        "LogoImage": "",
        "created_at": "",
        "updated_at": "",
        "_id": "",
        }
    }
    ```

## ImportantTopic

### Get All important topics

- #### Get /important-topics

  - ```
                  "res":{
        "message": "Important Topics are sucessfully retrieved",
        "importantTopics":[  {
            "_id": "",
            "defination": "",
            "definationTopic": "",
            "title": "",
            "titleTopic": "",
            "targetGroupType": "",
            "importantTopicGroupType": "",
            "created_at": "",
            "id": ""
        },
        ]

    }
    ```

  ```

  ```

### Get important topic by id

- #### Get /important-topics/:id
- ```
            "req":{

                "header" : {
            "authorization" : --token--
            }            }
  ```

````

- ```
            "res":{
        "message": "Important Topic ${id} is successfully retrieved",
        "importantTopic": {
            "_id": "",
            "defination": "",
            "definationTopic": "",
            "title": "",
            "titleTopic": "",
            "targetGroupType": "",
            "importantTopicGroupType": "",
            "created_at": "",
            "id": ""
        },
    }
````

### Get important topics by category

- #### Post /important-topics/category
- ```
              "req":{
                  "header" : {
              "authorization" : --token--
              },
              "body":{
            "categoryType": "",
              }
              }
  ```

````

- ```
              "res":{
        "message": "Important topics in category ${categoryType} are found",
    "importantTopics":[  {
                "_id": "",
                "defination": "",
                "definationTopic": "",
                "title": "",
                "titleTopic": "",
                "targetGroupType": "",
                "importantTopicGroupType": "",
                "created_at": "",
                "id": ""
            },
                ]
        }
````

### Get important topics by category ,target group and important topic group

- #### Post /important-topics/category-target-group-important-topic-group
- ```
                "req":{
                    "header" : {
                "authorization" : --token--
                },
                "body":{
              "categoryType": "",
              "targetGroup":"",
              "importantTopicGroup":""

                }
                }
  ```

````

- ```
                "res":{
        "message": "Important topics of category ${categoryType} ,important topic group name ${importantTopicGroup}  and target group ${targetGroup} are found",
        "importantTopics": [
            {
                "_id": "",
                "defination": "",
                "definationTopic": "",
                "title": "",
                "titleTopic": "",
                "targetGroupType": "",
                "importantTopicGroupType": "",
                "created_at": "",
                "__v": 0,
                "id": ""
            }
        ]
    }
````

### Get important topics by important topic group

- #### Post /important-topics/important-topic-group
- ```
                "req":{
                    "header" : {
                "authorization" : --token--
                },
                "body":{
              "importantTopicsGroup": "",
                }
                }
  ```

````

- ```
                "res":{
        "message": "Important topics of group ${importantTopicsGroup} are found",
        "importantTopics": [
            {
                "_id": "",
                "defination": "",
                "definationTopic": "",
                "title": "",
                "titleTopic": "",
                "targetGroupType": "",
                "importantTopicGroupType": "",
                "created_at": "",
                "__v": 0,
                "id": ""
            }
        ]
    }

````

### Create new important topic _(used by editor only)_

- #### Post /important-topics
- ```
            "req":{
                "header" : {
            "authorization" : --token--
            },
            "defination": "",
               "_id": "",
                "defination": "",
                "definationTopic": "",
                "title": "",
                "titleTopic": "",
                "targetGroupType": "",
                "importantTopicGroupType": "",
                "created_at": "",
                "updated": "",
                "id": ""
            }
  ```

````

- ```
            "res":{
    "message": "Important topic has been updated successfully",
    "createdImportantTopic": {
        "_id": "",
                "defination": "",
                "definationTopic": "",
                "title": "",
                "titleTopic": "",
                "targetGroupType": "",
                "importantTopicGroupType": "",
                "created_at": "",
                "id": ""
    }

    }
````

### Edit important topic info _(used by editor only)_

- #### Patch /important-topics/:id
- ```
            "req":{
                "header" : {
            "authorization" : --token--
            },
            "body":{
            }
            }
  ```

````
- ```
            "res":{
        "message": "Important topic group has been updated successfully",
        "updatedImportantTopic": {
        "_id": "",
                "defination": "",
                "definationTopic": "",
                "title": "",
                "titleTopic": "",
                "targetGroupType": "",
                "importantTopicGroupType": "",
                "created_at": "",
                "updated": "",
                "id": ""
        }
    }
````

### Delete important topic by id _(used by editor only)_

- #### Delete /important-topics/:id
- ```
            "req":{

                "header" : {
            "authorization" : --token--
            },

            }
  ```

````

- ```
            "res":{
        "message": "Important Topic Is Deleted Successfully",
        "deletedImportantTopic": {
        "_id": "",
                "defination": "",
                "definationTopic": "",
                "title": "",
                "titleTopic": "",
                "targetGroupType": "",
                "importantTopicGroupType": "",
                "created_at": "",
                "updated": "",
                "id": ""
        }
    }
````
