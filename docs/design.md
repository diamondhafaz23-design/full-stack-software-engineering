# Umoja Community – Design Document

## 1. User Stories

1. As a visitor, I want to view all communities so that I can explore available communities.
2. As a visitor, I want to search communities by name so that I can find communities that interest me.
3. As a member, I want to view community details so that I can understand their purpose.
4. As a member, I want to join a community so that I can participate in its activities.
5. As a member, I want to create posts so that I can share ideas with other members.
6. As an admin, I want to create and manage communities so that I can organize members and activities.

## 2. Roles

### Admin
- Create new communities.
- Update community information.
- Delete communities.
- Manage community members.

### Member
- View available communities.
- Search for communities.
- Join communities.
- Create and view posts.

## 3. Entities

### 1. User
- id
- name
- email
- password
- role
- createdAt

### 2. Community
- id
- name
- description
- type
- createdAt

### 3. Membership
- id
- userId
- communityId
- joinedAt

### 4. Post
- id
- title
- content
- userId
- communityId
- createdAt

### 5. Comment
- id
- content
- userId
- postId
- createdAt

## 4. API

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/communities | Get all communities |
| GET | /api/communities?search=name | Search communities by name |
| GET | /api/communities/:id | Get a community by ID |
| POST | /api/communities | Create a new community |

