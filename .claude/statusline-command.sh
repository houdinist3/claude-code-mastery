#!/usr/bin/env bash
# Claude Code statusLine 커맨드 스크립트
# 표시 항목: 모델명, 컨텍스트 사용량, 비용(누적 토큰 기반 추정)

input=$(cat)

# 모델 표시명 추출
model=$(echo "$input" | jq -r '.model.display_name // "Unknown Model"')

# 컨텍스트 사용량 추출 (pre-calculated 필드 사용)
used_pct=$(echo "$input" | jq -r '.context_window.used_percentage // empty')
remaining_pct=$(echo "$input" | jq -r '.context_window.remaining_percentage // empty')
context_size=$(echo "$input" | jq -r '.context_window.context_window_size // 0')

# 누적 토큰 수 추출 (비용 추정용)
total_input=$(echo "$input" | jq -r '.context_window.total_input_tokens // 0')
total_output=$(echo "$input" | jq -r '.context_window.total_output_tokens // 0')
model_id=$(echo "$input" | jq -r '.model.id // ""')

# 모델별 가격 설정 (USD per 1M tokens)
# claude-opus-4 계열
if echo "$model_id" | grep -qi "opus-4"; then
  price_input="15.00"
  price_output="75.00"
# claude-sonnet-4 계열
elif echo "$model_id" | grep -qi "sonnet-4"; then
  price_input="3.00"
  price_output="15.00"
# claude-haiku-3-5 계열
elif echo "$model_id" | grep -qi "haiku-3-5"; then
  price_input="0.80"
  price_output="4.00"
# claude-haiku-3 계열
elif echo "$model_id" | grep -qi "haiku-3"; then
  price_input="0.25"
  price_output="1.25"
# claude-sonnet-3-7 계열
elif echo "$model_id" | grep -qi "sonnet-3-7"; then
  price_input="3.00"
  price_output="15.00"
# claude-sonnet-3-5 계열
elif echo "$model_id" | grep -qi "sonnet-3-5"; then
  price_input="3.00"
  price_output="15.00"
# 기본값 (claude-sonnet 계열)
else
  price_input="3.00"
  price_output="15.00"
fi

# 비용 계산 (누적 토큰 기반, USD)
cost=$(awk -v ti="$total_input" -v to="$total_output" \
           -v pi="$price_input" -v po="$price_output" \
  'BEGIN { cost = (ti / 1000000 * pi) + (to / 1000000 * po); printf "%.4f", cost }')

# ANSI 색상 코드 (dim 환경 고려)
CYAN='\033[36m'
YELLOW='\033[33m'
GREEN='\033[32m'
MAGENTA='\033[35m'
RESET='\033[0m'
BOLD='\033[1m'

# 컨텍스트 사용량 표시 구성
if [ -n "$used_pct" ]; then
  # 사용량에 따라 색상 변경
  used_int=$(echo "$used_pct" | awk '{printf "%d", $1}')
  if [ "$used_int" -ge 80 ]; then
    ctx_color='\033[31m'  # 빨강 (80% 이상)
  elif [ "$used_int" -ge 50 ]; then
    ctx_color="$YELLOW"   # 노랑 (50~79%)
  else
    ctx_color="$GREEN"    # 초록 (50% 미만)
  fi
  ctx_display=$(printf "${ctx_color}ctx:${used_pct}%%${RESET}")
else
  ctx_display="${GREEN}ctx:--${RESET}"
fi

# 최종 상태 라인 출력
printf "${CYAN}[${model}]${RESET} ${ctx_display} ${MAGENTA}cost:\$${cost}${RESET}"
