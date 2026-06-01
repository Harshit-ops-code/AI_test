import ast
import re
from typing import Dict, Any, List

class CodeAnalyzer:
    def analyze_code(self, code: str, language: str = "python") -> Dict[str, Any]:
        """Analyze code structure and quality"""
        
        analysis = {
            "has_comments": False,
            "naming_convention": "good",
            "complexity": "medium",
            "line_count": 0,
            "function_count": 0,
            "line_length_violations": 0,
            "execution_time": None,
            "memory_usage": None,
            "formatted_code": code
        }
        
        try:
            if language == "python":
                return self._analyze_python_code(code, analysis)
            elif language == "javascript":
                return self._analyze_javascript_code(code, analysis)
            else:
                return analysis
        except Exception as e:
            print(f"Code analysis error: {e}")
            return analysis
    
    def _analyze_python_code(self, code: str, analysis: Dict) -> Dict[str, Any]:
        """Analyze Python code"""
        
        lines = code.split('\n')
        analysis["line_count"] = len(lines)
        
        # Check for comments
        comment_pattern = r'^\s*#'
        for line in lines:
            if re.match(comment_pattern, line):
                analysis["has_comments"] = True
                break
        
        # Check line length
        for line in lines:
            if len(line) > 80:
                analysis["line_length_violations"] += 1
        
        # Try to parse AST for deeper analysis
        try:
            tree = ast.parse(code)
            
            # Count functions
            functions = [node for node in ast.walk(tree) if isinstance(node, ast.FunctionDef)]
            analysis["function_count"] = len(functions)
            
            # Check naming conventions
            for func in functions:
                if not re.match(r'^[a-z_][a-z0-9_]*$', func.name):
                    analysis["naming_convention"] = "needs_improvement"
                    break
            
            # Estimate complexity (simple heuristic)
            analysis["complexity"] = self._estimate_complexity(tree)
            
        except SyntaxError:
            pass
        
        return analysis
    
    def _analyze_javascript_code(self, code: str, analysis: Dict) -> Dict[str, Any]:
        """Analyze JavaScript code"""
        
        lines = code.split('\n')
        analysis["line_count"] = len(lines)
        
        # Check for comments
        comment_patterns = [r'^\s*//', r'^\s*/\*']
        for line in lines:
            if any(re.match(pattern, line) for pattern in comment_patterns):
                analysis["has_comments"] = True
                break
        
        # Check line length
        for line in lines:
            if len(line) > 80:
                analysis["line_length_violations"] += 1
        
        # Simple function count
        function_pattern = r'\bfunction\b|\bconst\s+\w+\s*=\s*\(|=>'
        matches = re.findall(function_pattern, code)
        analysis["function_count"] = len(matches)
        
        return analysis
    
    def _estimate_complexity(self, tree: ast.AST) -> str:
        """Estimate code complexity"""
        
        nodes = list(ast.walk(tree))
        node_count = len(nodes)
        
        if node_count < 50:
            return "low"
        elif node_count < 150:
            return "medium"
        else:
            return "high"