package com.example.usermicroservice;

import io.restassured.RestAssured;
import io.restassured.http.ContentType;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.*;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class UserApiTest {

    @LocalServerPort
    private int port;

    @BeforeEach
    void setUp() {
        RestAssured.port = port;
    }

    // Scenario: Successfully add a new user
    @Test
    void shouldCreateUserSuccessfully() {
        String userJson = "{\"name\": \"John Doe\", \"email\": \"john@example.com\", \"password\": \"securepass\"}";

        given()
            .contentType(ContentType.JSON)
            .body(userJson)
        .when()
            .post("/user/add")
        .then()
            .statusCode(201)
            .body("id", notNullValue())
            .body("message", equalTo("User created successfully"));
    }

    // Scenario: Retrieve user details by ID
    @Test
    void shouldRetrieveUserById() {
        // First create a user to retrieve
        String userJson = "{\"name\": \"Jane Doe\", \"email\": \"jane@example.com\", \"password\": \"securepass\"}";
        int userId = given()
            .contentType(ContentType.JSON)
            .body(userJson)
        .when()
            .post("/user/add")
        .then()
            .statusCode(201)
            .extract().path("id");

        given()
        .when()
            .get("/user/" + userId)
        .then()
            .statusCode(200)
            .body("id", equalTo(userId))
            .body("name", equalTo("Jane Doe"))
            .body("email", equalTo("jane@example.com"));
    }

    // Scenario: Retrieve non-existent user by ID
    @Test
    void shouldReturn404ForNonExistentUser() {
        given()
        .when()
            .get("/user/99999")
        .then()
            .statusCode(404)
            .body("detail", notNullValue());
    }

    // Scenario: Successfully update an existing user
    @Test
    void shouldUpdateUserSuccessfully() {
        // Create user
        String userJson = "{\"name\": \"Update Me\", \"email\": \"update@example.com\", \"password\": \"pass\"}";
        int userId = given()
            .contentType(ContentType.JSON)
            .body(userJson)
        .when()
            .post("/user/add")
        .then()
            .statusCode(201)
            .extract().path("id");

        // Update user
        String updateJson = "{\"name\": \"Updated Name\", \"email\": \"updated@example.com\"}";
        
        given()
            .contentType(ContentType.JSON)
            .body(updateJson)
        .when()
            .put("/user/update/" + userId)
        .then()
            .statusCode(200)
            .body("name", equalTo("Updated Name"))
            .body("email", equalTo("updated@example.com"));
    }

    // Scenario: Add user with missing required fields
    @Test
    void shouldReturn400ForMissingFields() {
        String invalidJson = "{\"name\": \"No Email\"}"; // Missing email and password

        given()
            .contentType(ContentType.JSON)
            .body(invalidJson)
        .when()
            .post("/user/add")
        .then()
            .statusCode(400);
    }

    // Scenario: Add user with duplicate email
    @Test
    void shouldReturn409ForDuplicateEmail() {
        String userJson = "{\"name\": \"Duplicate\", \"email\": \"duplicate@example.com\", \"password\": \"pass\"}";

        // First creation
        given()
            .contentType(ContentType.JSON)
            .body(userJson)
        .when()
            .post("/user/add")
        .then()
            .statusCode(201);

        // Second creation (Duplicate)
        given()
            .contentType(ContentType.JSON)
            .body(userJson)
        .when()
            .post("/user/add")
        .then()
            .statusCode(409);
    }
}
