const USER_ID_1 = 'HkzZx5rD6SNQEUp5IoXYXNfZbt33';
const USER_ID_2 = 'KNEBk23NTGQykIwbnEwhVUSZ1eE2';
const USER_ID_3 = 'ZL7LD9bx3JaoP2VDfSLa5KfAzEn2';

export const users = [{
    id: USER_ID_1,
    email: 'brendabrown@gmail.com',
    fullName: 'Brenda Brown',
}, {
    id: USER_ID_2,
    email: 'jsmith@gmail.com',
    fullName: 'Jim Smith',
}, {
    id: USER_ID_3,
    email: 'janejones@gmail.com',
    fullName: 'Jane Jones',
}];

export const photos = [{
    url: '/cat_photo.jpg',
    title: 'My Cat',
    ownerId: USER_ID_1,
    sharedWith: [USER_ID_2],
}, {
    url: '/car_photo.jpg',
    title: 'My Car',
    ownerId: USER_ID_2,
    sharedWith: [USER_ID_1],
}];