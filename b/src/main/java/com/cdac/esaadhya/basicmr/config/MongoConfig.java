// MongoConfig.java
package com.cdac.esaadhya.basicmr.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.data.mongodb.config.EnableMongoAuditing;

@Configuration
@EnableMongoAuditing
public class MongoConfig {
    // MongoDB auditing configuration for @CreatedDate and @LastModifiedDate
}
