
package com.pgfinder.security;

import java.io.IOException;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.pgfinder.entity.User;
import com.pgfinder.repository.UserRepository;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class OwnerApprovalFilter extends OncePerRequestFilter {

    private final UserRepository userRepository;

    public OwnerApprovalFilter(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        String path = request.getServletPath();

        if (path.startsWith("/api/owner/")) {

            Authentication authentication =
                    SecurityContextHolder.getContext().getAuthentication();

            if (authentication != null &&
                    authentication.isAuthenticated()) {

                String email = authentication.getName();

                User owner = userRepository.findByEmail(email)
                        .orElse(null);

                if (owner == null ||
                        !"APPROVED".equals(owner.getOwnerStatus())) {

                    response.setStatus(
                            HttpServletResponse.SC_FORBIDDEN
                    );

                    response.setContentType("application/json");
                    response.getWriter().write(
                            "{\"message\":\"Owner approval required to access this API.\"}"
                    );

                    return;
                }
            }
        }

        filterChain.doFilter(request, response);
    }
}
