
package com.pgfinder.security;

import java.util.Arrays;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;
    private final OwnerApprovalFilter ownerApprovalFilter;

    public SecurityConfig(
            JwtAuthenticationFilter jwtAuthenticationFilter,
            OwnerApprovalFilter ownerApprovalFilter) {

        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
        this.ownerApprovalFilter = ownerApprovalFilter;
    }

    // Allow requests from React frontend
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(
            Arrays.asList("http://localhost:5173")
        );

        configuration.setAllowedMethods(
            Arrays.asList(
                "GET", "POST", "PUT", "DELETE",
                "PATCH", "OPTIONS"
            )
        );

        configuration.setAllowedHeaders(
            Arrays.asList(
                "Authorization", "Content-Type", "Accept"
            )
        );

        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
            new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))

            .csrf(AbstractHttpConfigurer::disable)
            .httpBasic(AbstractHttpConfigurer::disable)
            .formLogin(AbstractHttpConfigurer::disable)

            .sessionManagement(session -> session
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )

            .exceptionHandling(exception -> exception
                .authenticationEntryPoint(
                    new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED)
                )
            )

            .authorizeHttpRequests(auth -> auth

                // Allow CORS preflight requests
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                // Admin APIs
                .requestMatchers("/api/admin/**").hasRole("ADMIN")

                // Owner APIs
                .requestMatchers("/api/owner/**").hasRole("OWNER")

                // User APIs
                .requestMatchers("/api/favorites/**").hasRole("USER")

                .requestMatchers("/api/notifications/**")
                .hasAnyRole("USER", "OWNER")

                // User booking history
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/users/bookings"
                ).hasRole("USER")

                // User review submission
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/pgs/*/reviews"
                ).hasRole("USER")

                // User booking submission
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/pgs/*/bookings"
                ).hasRole("USER")

                // Public PG viewing, reviews and ratings
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/pgs/**"
                ).permitAll()

                .anyRequest().permitAll()
            )

            .addFilterBefore(
                jwtAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class
            )

            .addFilterAfter(
                ownerApprovalFilter,
                JwtAuthenticationFilter.class
            );

        return http.build();
    }
}
